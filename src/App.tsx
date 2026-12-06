import { useCallback, useEffect, useRef, useState } from 'react'
import { Aperture, BookOpen, Check, ChevronRight, Clapperboard, Download, Gauge, Menu, Pause, Play, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import './App.css'
import CoverageScene from './components/CoverageScene'
import ShotMonitor from './components/ShotMonitor'
import Timeline from './components/Timeline'
import LessonPanel from './components/LessonPanel'
import { approaches, glossary, lessons, productions, type ShotSetup } from './data/curriculum'
import { beatMarkers, transitionMeta } from './data/scene'

type View = 'studio' | 'productions' | 'guide'
type CustomShot = { time: number; setup: ShotSetup }
const readCompleted = () => { try { const saved = JSON.parse(localStorage.getItem('shotcraft-progress') || '[]'); return new Set<string>(Array.isArray(saved) ? saved : []) } catch { return new Set<string>() } }
const baseShotIndex = (time: number) => { let index = 0; beatMarkers.forEach((marker, markerIndex) => { if (time >= marker.time) index = markerIndex }); return index }
const formatSetup = (setup: ShotSetup) => `${setup.size.toUpperCase()} · ${setup.angle.toUpperCase()} · ${setup.movement.toUpperCase()} · ${setup.lens} mm · ${transitionMeta[setup.transition].label}`

export default function App() {
  const [view, setView] = useState<View>('studio')
  const [lessonIndex, setLessonIndex] = useState(0)
  const [completed, setCompleted] = useState<Set<string>>(readCompleted)
  const [approachId, setApproachId] = useState('observe')
  const [time, setTime] = useState(0)
  const timeRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [overrides, setOverrides] = useState<Record<string, ShotSetup>>({})
  const [customShots, setCustomShots] = useState<CustomShot[]>([])
  const [previewToken, setPreviewToken] = useState(0)
  const [toast, setToast] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [selectedProduction, setSelectedProduction] = useState(productions[0].id)
  const [search, setSearch] = useState('')
  const [checks, setChecks] = useState<boolean[]>(Array(8).fill(false))
  const closeNavRef = useRef<HTMLButtonElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const previousShotKey = useRef('')
  const approach = approaches.find((item) => item.id === approachId) ?? approaches[0]
  const lesson = lessons[lessonIndex]
  const production = productions.find((item) => item.id === selectedProduction) ?? productions[0]
  const shotIndex = baseShotIndex(time)
  const baseMarkerTime = beatMarkers[shotIndex].time
  const activeCustom = [...customShots].reverse().find((shot) => shot.time <= time && shot.time > baseMarkerTime)
  const activeShotKey = activeCustom ? `custom:${activeCustom.time.toFixed(1)}` : `${approachId}:${shotIndex}`
  const activeShot = overrides[activeShotKey] ?? activeCustom?.setup ?? approach.shots[shotIndex]
  const activeNote = activeCustom ? `Custom shot at ${activeCustom.time.toFixed(1)} seconds. Adjust its setup to test a new editorial beat.` : approach.shots[shotIndex].note
  const notify = useCallback((message: string) => setToast(message), [])
  const setPlayhead = useCallback((nextTime: number) => { const bounded = Math.max(0, Math.min(12, nextTime)); timeRef.current = bounded; setTime(bounded) }, [])
  const togglePlay = useCallback(() => { if (!playing && timeRef.current >= 12) setPlayhead(0); setPlaying(!playing) }, [playing, setPlayhead])

  useEffect(() => { if (!toast) return; const timeout = window.setTimeout(() => setToast(''), 3200); return () => window.clearTimeout(timeout) }, [toast])
  useEffect(() => {
    if (!playing) return
    const startedAt = performance.now() - timeRef.current * 1000
    let raf = 0
    const update = (now: number) => { const nextTime = (now - startedAt) / 1000; if (nextTime >= 12) { setPlayhead(0); setPlaying(false); return }; setPlayhead(nextTime); raf = requestAnimationFrame(update) }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [playing, setPlayhead])
  useEffect(() => {
    let previewTimer = 0
    if (previousShotKey.current && previousShotKey.current !== activeShotKey && playing) previewTimer = window.setTimeout(() => setPreviewToken((token) => token + 1), 0)
    previousShotKey.current = activeShotKey
    return () => window.clearTimeout(previewTimer)
  }, [activeShotKey, playing])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileNav) { setMobileNav(false); menuButtonRef.current?.focus(); return }
      const target = event.target as HTMLElement
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName) || target.isContentEditable) return
      if (event.code === 'Space' && view === 'studio') { event.preventDefault(); togglePlay() }
      if (view === 'studio' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) { event.preventDefault(); setPlaying(false); setPlayhead(timeRef.current + (event.key === 'ArrowRight' ? 0.1 : -0.1)) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileNav, setPlayhead, togglePlay, view])
  useEffect(() => { if (mobileNav) closeNavRef.current?.focus() }, [mobileNav])

  const toggleComplete = () => { const next = new Set(completed); if (next.has(lesson.id)) next.delete(lesson.id); else next.add(lesson.id); setCompleted(next); localStorage.setItem('shotcraft-progress', JSON.stringify([...next])); notify(next.has(lesson.id) ? 'Lesson added to your completed path.' : 'Lesson marked incomplete.') }
  const updateShot = (patch: Partial<ShotSetup>) => setOverrides((current) => ({ ...current, [activeShotKey]: { ...activeShot, ...patch } }))
  const setBaseShotAt = (targetTime: number, patch: Partial<ShotSetup>) => { const index = baseShotIndex(targetTime); const key = `${approachId}:${index}`; setOverrides((current) => ({ ...current, [key]: { ...approach.shots[index], ...current[key], ...patch } })) }
  const addShot = () => {
    const markerTime = Number(time.toFixed(1))
    if (beatMarkers.some((marker) => Number(marker.time.toFixed(1)) === markerTime)) { notify('A story shot already exists here. Seek between beats to add a custom shot.'); return }
    if (customShots.some((shot) => shot.time === markerTime)) { notify('A custom shot already exists at this time.'); return }
    const next = [...customShots, { time: markerTime, setup: activeShot }].sort((a, b) => a.time - b.time)
    setCustomShots(next); setPlayhead(markerTime); notify(`Shot marker added at ${markerTime.toFixed(1)} seconds.`)
  }
  const resetScene = () => { setPlaying(false); setPlayhead(0); setApproachId('observe'); setOverrides({}); setCustomShots([]); setPreviewToken(0); notify('Scene reset to the Observe coverage plan.') }
  const exportPlan = () => {
    const lines = [
      'SHOTCRAFT — THE ENVELOPE SHOT LIST', '===================================',
      `Approach: ${approach.name} · ${approach.rhythm}`, `Visual principle: ${approach.principle}`,
      'Picture reference: Scene 01 · 12 seconds · 24 fps · 16:9 teaching frame',
      'Lens references are stated for full frame; adapt for the actual camera format.', '', 'BASE SHOTS',
      ...approach.shots.flatMap((shot, index) => { const setup = overrides[`${approachId}:${index}`] ?? shot; return [`${String(index + 1).padStart(2, '0')}  ${beatMarkers[index].time.toFixed(1).padStart(4, '0')}s  ${beatMarkers[index].label.toUpperCase()} — ${formatSetup(setup)}`, `    Purpose: ${shot.note}`] }),
      '', 'CUSTOM SHOT MARKERS',
      ...(customShots.length ? customShots.map((shot) => { const setup = overrides[`custom:${shot.time.toFixed(1)}`] ?? shot.setup; return `${shot.time.toFixed(1)}s  ${formatSetup(setup)}` }) : ['None']),
      '', 'SCENE BOUNDARY CHECK', '[ ] First image creates the intended question and level of orientation', '[ ] Entrance removes logistics the audience does not need', '[ ] Final reaction or consequence has time to register', '[ ] Closing image leaves the intended thought', '[ ] Exit transition expresses the relationship with the next scene',
      '', 'COVERAGE & EDIT QC', '[ ] Every shot adds information, emotion, or energy', '[ ] Geography, eyelines, and screen direction remain readable', '[ ] Same-subject cuts have a deliberate size and angle change', '[ ] Movement has motivated start and end frames', '[ ] Shot purposes and must-have coverage are clear to the crew', '[ ] List is versioned against the current script and edit',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = 'The-Envelope-Shot-List.txt'; link.click(); URL.revokeObjectURL(url)
    notify('Shot list exported with camera choices, transitions, and scene-boundary checks.')
  }
  const runDrill = () => {
    setPlaying(false)
    const targetTime = lesson.setupTime
    if (lesson.id === 'intent') { setApproachId('observe'); notify('Observe loaded. Compare its restrained coverage with Suspense.') }
    else if (lesson.id === 'entrances-exits') { setBaseShotAt(11.2, { transition: 'fade' }); setPreviewToken((token) => token + 1); notify('Exit loaded. Compare the opening and closing images, then test transitions.') }
    else if (lesson.id === 'scale') { setBaseShotAt(7.2, { size: 'insert', angle: 'high', movement: 'push', lens: 65 }); notify('Envelope isolated. Switch to Wide to compare information and emphasis.') }
    else if (lesson.id === 'lens-angle') { setBaseShotAt(4.8, { size: 'close', angle: 'eye', movement: 'static', lens: 85 }); notify('85 mm close-up loaded. Try 24 mm and then change the camera angle.') }
    else if (lesson.id === 'composition') { setBaseShotAt(2.4, { size: 'medium', angle: 'eye', movement: 'push', lens: 35 }); notify('Motivated push loaded. Compare Static and Track in the monitor and map.') }
    else if (lesson.id === 'continuity') { setApproachId('observe'); notify('Observe coverage loaded. Orbit the map and follow the active camera.') }
    else if (lesson.id === 'editing') { setBaseShotAt(9.6, { size: 'close', angle: 'eye', movement: 'static', lens: 65 }); notify('Static decision close-up loaded. Add a marker where attention changes.') }
    else if (lesson.id === 'transitions') { setBaseShotAt(11.2, { transition: 'fade' }); setPreviewToken((token) => token + 1); notify('Scene exit loaded. Preview each transition as a different kind of punctuation.') }
    else { exportPlan(); return }
    setPlayhead(targetTime)
    document.getElementById('scene-lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const navigate = (nextView: View) => { setView(nextView); setMobileNav(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const checklist = ['Write the scene turn and choose the governing point of view.', 'Design a first image with the intended question and orientation.', 'Make geography, eyelines, look room, and screen direction readable.', 'Give every new shot a purpose beyond adding visual variety.', 'Motivate camera moves and check their start and end frames.', 'Test cut points on action, thought, reaction, and new information.', 'Let the final consequence land and choose a meaningful exit transition.', 'Export a versioned shot list with priorities and practical dependencies.']
  const filteredGlossary = glossary.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => navigate('studio')} aria-label="Shotcraft Studio home"><span className="brand-mark"><Aperture size={22} /></span><span><strong>SHOTCRAFT</strong><small>VISUAL SHOT THEORY FIELD MANUAL</small></span></button>
        <nav className="topnav" aria-label="Main navigation">
          <button type="button" className={view === 'studio' ? 'active' : ''} onClick={() => navigate('studio')}><SlidersHorizontal size={16} />Studio</button>
          <button type="button" className={view === 'productions' ? 'active' : ''} onClick={() => navigate('productions')}><Clapperboard size={16} />Playbooks</button>
          <button type="button" className={view === 'guide' ? 'active' : ''} onClick={() => navigate('guide')}><BookOpen size={16} />Field guide</button>
        </nav>
        <div className="topbar-progress"><span className="progress-ring" style={{ background: `conic-gradient(var(--accent) ${completed.size / lessons.length * 360}deg, var(--line) 0deg)` }}><i>{completed.size}</i></span><span><strong>{completed.size}/{lessons.length} complete</strong><small>Saved in this browser</small></span></div>
        <button ref={menuButtonRef} type="button" className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open lesson navigation"><Menu size={20} /></button>
      </header>
      <div className="app-body">
        {mobileNav && <button type="button" className="nav-backdrop" onClick={() => setMobileNav(false)} aria-label="Close lesson navigation" />}
        <aside className={`lesson-sidebar ${mobileNav ? 'is-open' : ''}`} aria-label="Course lessons">
          <div className="sidebar-title"><span>THE DIRECTOR’S PATH</span><button ref={closeNavRef} type="button" className="sidebar-close" onClick={() => { setMobileNav(false); menuButtonRef.current?.focus() }} aria-label="Close lesson navigation"><X size={19} /></button></div>
          <div className="sidebar-progress"><span style={{ width: `${completed.size / lessons.length * 100}%` }} /></div>
          <p className="sidebar-summary">Nine decisions from first reading to final shot list.</p>
          <nav className="lesson-nav">{lessons.map((item, index) => <button type="button" key={item.id} className={lessonIndex === index && view === 'studio' ? 'active' : ''} onClick={() => { setLessonIndex(index); navigate('studio') }}><span className="lesson-number">{completed.has(item.id) ? <Check size={14} /> : String(index + 1).padStart(2, '0')}</span><span><strong>{item.shortTitle}</strong><small>{item.duration}</small></span><ChevronRight size={15} /></button>)}</nav>
          <div className="shortcut-note"><span>DIRECTOR’S KEYS</span><p><kbd>Space</kbd> Play / pause</p><p><kbd>←</kbd><kbd>→</kbd> Seek ±0.1 sec</p></div>
        </aside>
        <main className="main-content">
          {view === 'studio' && <div className="studio-layout">
            <div className="lesson-column"><LessonPanel lesson={lesson} index={lessonIndex} total={lessons.length} completed={completed.has(lesson.id)} onComplete={toggleComplete} onNext={() => setLessonIndex((lessonIndex + 1) % lessons.length)} onDrill={runDrill} /></div>
            <div className="lab-column" id="scene-lab">
              <div className="lab-header"><div><span>INTERACTIVE COVERAGE LAB</span><h2>Direct the attention.</h2></div><button type="button" className="icon-text-button" onClick={resetScene}><RotateCcw size={15} />Reset scene</button></div>
              <div className="approach-picker" role="group" aria-label="Coverage approach">{approaches.map((item) => <button type="button" key={item.id} className={approachId === item.id ? 'active' : ''} onClick={() => setApproachId(item.id)} aria-pressed={approachId === item.id}><span style={{ backgroundColor: item.accent }} />{item.name}</button>)}</div>
              <p className="approach-description"><strong>{approach.rhythm}</strong> · {approach.description}</p>
              <div className="visual-lab-grid"><ShotMonitor setup={activeShot} note={activeNote} shotNumber={shotIndex + 1} time={time} playing={playing} previewToken={previewToken} /><CoverageScene time={time} playing={playing} shotIndex={shotIndex} setup={activeShot} approachAccent={approach.accent} /></div>
              <div className="transport">
                <button type="button" className="play-button" onClick={togglePlay} aria-label={playing ? 'Pause scene' : 'Play scene'}>{playing ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}</button>
                <button type="button" className="transport-reset" onClick={() => { setPlaying(false); setPlayhead(0) }} aria-label="Return to scene start"><RotateCcw size={17} /></button>
                <div className="transport-time"><strong>00:{time.toFixed(1).padStart(4, '0')}</strong><span>/ 00:12.0</span></div>
                <div className="transport-approach"><span>SHOT {String(shotIndex + 1).padStart(2, '0')} · {activeShot.size.toUpperCase()}</span><small>{activeShot.lens} mm · {activeShot.movement}</small></div>
                <div className="shot-progress" aria-label={`Shot ${shotIndex + 1} of 6`}>{beatMarkers.map((marker, index) => <span key={marker.time} className={index === shotIndex ? 'active' : index < shotIndex ? 'passed' : ''} />)}</div>
                <button type="button" className="export-button" onClick={exportPlan}><Download size={16} />Export shot list</button>
              </div>
              <Timeline time={time} shotIndex={shotIndex} activeShot={activeShot} activeNote={activeNote} customShots={customShots.map((shot) => shot.time)} onSeek={(nextTime) => { setPlaying(false); setPlayhead(nextTime) }} onAddShot={addShot} onRemoveShot={(shotTime) => setCustomShots(customShots.filter((shot) => shot.time !== shotTime))} onShotChange={updateShot} onPreviewTransition={() => setPreviewToken((token) => token + 1)} />
              <p className="synth-note">The viewfinder is a compositional teaching model, not a lens-calibration tool. Test your actual camera format, blocking, and edit before production.</p>
            </div>
          </div>}
          {view === 'productions' && <section className="playbook-view">
            <div className="view-heading"><span>PRODUCTION PLAYBOOKS</span><h1>One visual language. Different constraints.</h1><p>The dramatic question stays constant; coverage, time, and practical priorities change with the medium. Choose a production type to adapt your shot-design process.</p></div>
            <div className="production-tabs" role="tablist" aria-label="Production types">{productions.map((item) => <button type="button" role="tab" aria-selected={selectedProduction === item.id} className={selectedProduction === item.id ? 'active' : ''} key={item.id} onClick={() => setSelectedProduction(item.id)}>{item.name}</button>)}</div>
            <div className="production-detail" role="tabpanel"><div className="production-focus"><span>PRIMARY LENS</span><h2>{production.focus}</h2><p>{production.name}</p></div><div className="production-guidance"><span>WORKING APPROACH</span><p>{production.guidance}</p></div><div className="production-deliver"><span>PLAN THE HANDOFF</span><p>{production.deliver}</p></div></div>
            <div className="universal-chain"><div><span>UNIVERSAL SHOT-DESIGN CHAIN</span><h2>Intent → opening image → coverage → cut points → closing image → shot list</h2></div><button type="button" className="button button-primary" onClick={() => { setLessonIndex(0); navigate('studio'); notify(`${production.name} lens loaded. Apply it to each lesson.`) }}>Apply this lens in Studio<ChevronRight size={17} /></button></div>
            <div className="production-notes"><article><span>PROTECT THE ESSENTIALS</span><h3>Planned productions</h3><p>Drama, action, commercials, and animation let you design exact openings, closing frames, and transitions in advance. Keep must-have story coverage visible when the schedule compresses.</p></article><article><span>DESIGN FOR ATTENTION</span><h3>Responsive productions</h3><p>Documentary and social formats often change in real time or in the edit. Preserve a readable observational frame, listen for turns, and test the first and final images under real viewing conditions.</p></article></div>
          </section>}
          {view === 'guide' && <section className="guide-view">
            <div className="view-heading"><span>FIELD REFERENCE</span><h1>The details that make a shot usable.</h1><p>A compact reference for planning, shooting, and editing. Search the glossary or work through the final visual QC gate.</p></div>
            <div className="guide-grid">
              <section className="delivery-checklist"><div className="guide-section-heading"><div><Gauge size={19} /><h2>Visual QC gate</h2></div><span>{checks.filter(Boolean).length}/8 checked</span></div>{checklist.map((item, index) => <label key={item} className={checks[index] ? 'checked' : ''}><input type="checkbox" checked={checks[index]} onChange={() => setChecks(checks.map((value, itemIndex) => itemIndex === index ? !value : value))} /><span className="check-box">{checks[index] && <Check size={14} />}</span><span>{item}</span></label>)}<button type="button" className="text-action" onClick={() => setChecks(Array(8).fill(false))}>Reset checklist<RotateCcw size={14} /></button></section>
              <section className="session-anatomy"><span>THREE-PASS METHOD</span><h2>Read, cover, then question.</h2><div><strong>01</strong><p><b>Story pass</b>Name the turn, point of view, first image, decisive reaction, and final consequence before discussing equipment.</p></div><div><strong>02</strong><p><b>Coverage pass</b>Map geography and blocking. Choose sizes, angles, lenses, and moves that reveal the turn while preserving orientation.</p></div><div><strong>03</strong><p><b>Edit pass</b>Test entrances, cut points, reactions, exits, and transitions against real attention—not just the original shot list.</p></div><aside><strong>First frame ↔ last frame</strong><p>Put the two images side by side. If nothing has changed in meaning, relationship, or question, the scene may not yet have a visual design.</p></aside></section>
            </div>
            <section className="glossary-section"><div className="glossary-heading"><div><span>GLOSSARY</span><h2>Speak the same language.</h2></div><label className="search-field"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search terms or definitions" aria-label="Search glossary" />{search && <button type="button" onClick={() => setSearch('')} aria-label="Clear glossary search"><X size={15} /></button>}</label></div>{filteredGlossary.length ? <div className="glossary-grid">{filteredGlossary.map(([term, definition]) => <article key={term}><h3>{term}</h3><p>{definition}</p></article>)}</div> : <div className="empty-state"><p>No terms match “{search}”.</p><button type="button" onClick={() => setSearch('')}>Clear search</button></div>}</section>
            <section className="sources-section"><span>RETURN TO THE PRACTICAL PATH</span><div className="source-actions"><button type="button" onClick={() => { setLessonIndex(1); navigate('studio') }}>Review scene entrances & exits<ChevronRight size={15} /></button><button type="button" onClick={() => { setLessonIndex(7); navigate('studio') }}>Practice transitions<ChevronRight size={15} /></button></div></section>
          </section>}
        </main>
      </div>
      {toast && <div className="toast" role="status"><Check size={17} />{toast}<button type="button" onClick={() => setToast('')} aria-label="Dismiss notification"><X size={15} /></button></div>}
    </div>
  )
}
