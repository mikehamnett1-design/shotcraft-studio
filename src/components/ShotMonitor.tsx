import { Aperture, ScanLine } from 'lucide-react'
import type { ShotSetup } from '../data/curriculum'
const sizeLabels = { wide: 'WIDE SHOT', medium: 'MEDIUM SHOT', close: 'CLOSE-UP', insert: 'INSERT' }
const angleLabels = { eye: 'EYE LEVEL', low: 'LOW ANGLE', high: 'HIGH ANGLE' }
const movementLabels = { static: 'STATIC', push: 'SLOW PUSH', track: 'LATERAL TRACK', handheld: 'HANDHELD' }
type Props = { setup: ShotSetup; note: string; shotNumber: number; time: number; playing: boolean; previewToken: number }
export default function ShotMonitor({ setup, note, shotNumber, time, playing, previewToken }: Props) {
  const zoomBySize = { wide: 0.78, medium: 1.02, close: 1.52, insert: 2.15 }
  const focus = setup.size === 'insert' ? { x: 330, y: 249 } : setup.size === 'close' ? { x: 420, y: 178 } : { x: 320, y: 192 }
  const zoom = zoomBySize[setup.size] * (0.91 + setup.lens / 650)
  const angleOffset = setup.angle === 'high' ? -22 : setup.angle === 'low' ? 18 : 0
  const localProgress = Math.min(1, Math.max(0, (time % 2.4) / 2.4))
  const moveX = setup.movement === 'track' && playing ? (localProgress - 0.5) * 18 : 0
  const pushZoom = setup.movement === 'push' && playing ? localProgress * 0.055 : 0
  const handheldX = setup.movement === 'handheld' && playing ? Math.sin(time * 11) * 1.8 : 0
  const handheldY = setup.movement === 'handheld' && playing ? Math.sin(time * 13.7) * 1.3 : 0
  const finalZoom = zoom + pushZoom
  const horizon = setup.angle === 'high' ? 83 : setup.angle === 'low' ? 148 : 112
  const backgroundScale = 1.09 - setup.lens / 650
  const depthBlur = setup.lens >= 65 && setup.size !== 'wide' ? 1.25 : setup.lens >= 45 ? 0.45 : 0
  return <div className="shot-monitor">
    <div className="monitor-bar"><span><i /> CAMERA {String(shotNumber).padStart(2, '0')}</span><span>16:9 · 24 FPS</span><span>{setup.lens} MM · FULL FRAME</span></div>
    <div className={`monitor-viewport transition-${setup.transition} ${previewToken > 0 ? 'is-previewing' : ''}`}>
      <svg key={previewToken} className="monitor-image" viewBox="0 0 640 360" role="img" aria-label={`${sizeLabels[setup.size]}, ${angleLabels[setup.angle]}, ${movementLabels[setup.movement]}, ${setup.lens} millimeter lens`}>
        <defs>
          <linearGradient id="wall-light" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#33434d" /><stop offset="0.55" stopColor="#1b262d" /><stop offset="1" stopColor="#0b1014" /></linearGradient>
          <linearGradient id="window-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6d9" stopOpacity=".82" /><stop offset="1" stopColor="#92a7b4" stopOpacity=".18" /></linearGradient>
          <radialGradient id="table-light" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#b7a895" /><stop offset="1" stopColor="#4d4842" /></radialGradient>
          <filter id="background-soften"><feGaussianBlur stdDeviation={depthBlur} /></filter>
          <filter id="envelope-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <rect width="640" height="360" fill="#080c10" />
        <g transform={`translate(${320 + moveX + handheldX} ${180 + angleOffset + handheldY}) scale(${finalZoom}) translate(${-focus.x} ${-focus.y})`}>
          <g filter={depthBlur ? 'url(#background-soften)' : undefined} transform={`translate(320 ${horizon}) scale(${backgroundScale}) translate(-320 -${horizon})`}>
            <rect x="-80" y="-60" width="800" height="310" fill="url(#wall-light)" /><rect x="-80" y={horizon} width="800" height="260" fill="#11181c" /><path d={`M-80 ${horizon}H720`} stroke="#78858a" strokeOpacity=".25" />
            <g opacity=".88"><rect x="54" y="42" width="152" height="128" fill="url(#window-light)" /><path d="M130 42V170M54 106H206" stroke="#192229" strokeWidth="8" /><path d="M72 42L12 230M190 42L300 260" stroke="#f6e6d9" strokeOpacity=".08" strokeWidth="45" /></g>
            <g><rect x="475" y="34" width="100" height="184" fill="#10181d" stroke="#56636a" strokeWidth="3" /><rect x="489" y="49" width="72" height="103" fill="#1f3038" /><circle cx="548" cy="173" r="4" fill="#fbd535" /></g>
            <path d="M318 0V45" stroke="#11181c" strokeWidth="4" /><path d="M289 66Q318 22 347 66Z" fill="#090d10" /><ellipse cx="318" cy="67" rx="31" ry="7" fill="#f6e6d9" opacity=".65" /><path d="M286 70L208 247H430L350 70Z" fill="#f6e6d9" opacity=".035" />
          </g>
          <g opacity=".68"><ellipse cx="76" cy="280" rx="84" ry="18" fill="#070a0c" /><path d="M26 245H124L112 261H38Z" fill="#25282a" /><path d="M46 260L38 330M104 260L116 330" stroke="#25282a" strokeWidth="7" /></g>
          <g id="friend-offer"><ellipse cx="226" cy="323" rx="69" ry="13" fill="#05080a" opacity=".7" /><path d="M180 302L188 201Q192 171 222 165Q253 169 266 201L276 302Z" fill="#263947" /><path d="M190 204Q161 228 154 264" stroke="#263947" strokeWidth="22" strokeLinecap="round" /><path d="M252 205Q284 221 305 240" stroke="#263947" strokeWidth="20" strokeLinecap="round" /><path d="M302 238L329 242" stroke="#c39c85" strokeWidth="12" strokeLinecap="round" /><circle cx="224" cy="139" r="37" fill="#bd927a" /><path d="M188 139Q186 94 226 98Q265 100 260 143Q244 122 217 121Q201 133 188 139" fill="#151719" /><path d="M238 145L246 146" stroke="#28201d" strokeWidth="3" strokeLinecap="round" /><path d="M231 159Q239 162 245 157" stroke="#6f4c41" strokeWidth="2" fill="none" /><path d="M207 178L224 199L239 177" fill="#e0d4c7" opacity=".65" /></g>
          <g id="friend-recipient"><ellipse cx="433" cy="324" rx="70" ry="13" fill="#05080a" opacity=".7" /><path d="M383 303L391 203Q397 174 427 167Q459 171 472 204L484 303Z" fill="#4a3836" /><path d="M402 210Q370 231 355 258" stroke="#4a3836" strokeWidth="21" strokeLinecap="round" /><path d="M460 211Q492 237 500 269" stroke="#4a3836" strokeWidth="20" strokeLinecap="round" /><circle cx="429" cy="140" r="37" fill="#caa18b" /><path d="M394 146Q388 105 424 99Q463 95 468 135L460 161L452 130Q422 117 394 146" fill="#292221" /><path d="M405 145L413 144" stroke="#30231f" strokeWidth="3" strokeLinecap="round" /><path d="M404 159Q411 155 418 159" stroke="#80574b" strokeWidth="2" fill="none" /><path d="M413 179L429 197L444 177" fill="#b99a8d" opacity=".52" /></g>
          <g id="table"><ellipse cx="331" cy="291" rx="188" ry="37" fill="#05080a" opacity=".62" /><path d="M170 242Q331 211 492 242L471 279Q331 311 191 279Z" fill="url(#table-light)" /><ellipse cx="331" cy="241" rx="162" ry="31" fill="#81766a" /><path d="M205 275L192 350M457 275L470 350" stroke="#343131" strokeWidth="12" />
            <g opacity=".82"><ellipse cx="246" cy="230" rx="23" ry="7" fill="#282729" /><path d="M229 196H261L257 228Q245 236 233 228Z" fill="#c9c1b7" /><ellipse cx="245" cy="196" rx="16" ry="5" fill="#43352e" /><path d="M260 202Q278 202 270 216Q266 221 258 217" stroke="#c9c1b7" strokeWidth="5" fill="none" /></g>
            <g opacity=".72"><ellipse cx="419" cy="230" rx="22" ry="7" fill="#282729" /><path d="M403 198H433L429 228Q418 234 407 228Z" fill="#b8b0a7" /><ellipse cx="418" cy="198" rx="15" ry="5" fill="#3c302a" /></g>
            <g filter={setup.size === 'insert' ? 'url(#envelope-glow)' : undefined}><path d="M294 222L354 217L366 239L304 246Z" fill="#f6e6d9" /><path d="M294 222L330 236L354 217M304 246L329 229L366 239" stroke="#a78f7c" strokeWidth="1.4" fill="none" /><circle cx="331" cy="231" r="5" fill="#002fff" opacity=".85" /></g>
          </g>
        </g>
      </svg>
      <div className="viewfinder-guides" aria-hidden="true"><i /><i /><i /><i /><span /></div><div className="focus-box" aria-hidden="true"><ScanLine size={18} /><span>{setup.size === 'insert' ? 'OBJECT' : 'FACE'} · AF</span></div>
      {previewToken > 0 && <div key={previewToken} className={`transition-preview transition-preview-${setup.transition}`} aria-hidden="true">{(setup.transition === 'match' || setup.transition === 'whip') && <span className="transition-shape" />}</div>}
      <div className="monitor-rec"><span>{playing ? 'PLAY' : 'PAUSE'}</span><strong>00:{time.toFixed(1).padStart(4, '0')}</strong></div>
    </div>
    <div className="monitor-caption"><Aperture size={18} /><div><strong>{sizeLabels[setup.size]} · {angleLabels[setup.angle]} · {movementLabels[setup.movement]}</strong><p>{note}</p></div></div>
  </div>
}
