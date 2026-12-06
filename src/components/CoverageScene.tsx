import { useEffect, useRef, useState } from 'react'
import { RotateCcw, RotateCw, MousePointer2 } from 'lucide-react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { ShotSetup } from '../data/curriculum'
const DURATION = 12
const SHOT_STARTS = [0, 2.4, 4.8, 7.2, 9.6, 11.2]
const CAMERA_ANGLES = [-58, -35, -12, 12, 35, 58]
declare global { interface Window { __SCENE_READY__?: boolean; __seek?: (time: number) => void; __SCENE_STATS__?: { calls: number; triangles: number; fps: number } } }
type Props = { time: number; playing: boolean; shotIndex: number; setup: ShotSetup; approachAccent: string }
export default function CoverageScene(props: Props) {
  const mount = useRef<HTMLDivElement>(null), latest = useRef(props), controlsRef = useRef<OrbitControls | null>(null), cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => { latest.current = props })
  const resetView = () => { cameraRef.current?.position.set(8.2, 6.2, 9.4); controlsRef.current?.target.set(0, 1.15, 0); controlsRef.current?.update() }
  const rotateView = () => { if (!cameraRef.current || !controlsRef.current) return; const p = cameraRef.current.position, a = Math.atan2(p.z, p.x) + Math.PI / 4, r = Math.hypot(p.x, p.z); p.x = Math.cos(a) * r; p.z = Math.sin(a) * r; controlsRef.current.update() }
  useEffect(() => {
    const container = mount.current
    if (!container) return
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }) } catch { window.setTimeout(() => setFailed(true), 0); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setClearColor('#070707'); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08
    renderer.domElement.setAttribute('aria-label', 'Interactive three-dimensional coverage map with two actors, an action axis, and six camera positions'); renderer.domElement.setAttribute('role', 'img'); container.appendChild(renderer.domElement)
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#070707'); scene.fog = new THREE.Fog('#070707', 15, 34)
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100); camera.position.set(8.2, 6.2, 9.4); cameraRef.current = camera
    const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(0, 1.15, 0); controls.enableDamping = true; controls.dampingFactor = .065; controls.enablePan = false; controls.minDistance = 8; controls.maxDistance = 18; controls.minPolarAngle = Math.PI * .18; controls.maxPolarAngle = Math.PI * .46; controlsRef.current = controls
    scene.add(new THREE.HemisphereLight('#dbe8ef', '#12171c', 2.15))
    const key = new THREE.DirectionalLight('#f6e6d9', 4.1); key.position.set(-5, 9, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -7; key.shadow.camera.right = 7; key.shadow.camera.top = 7; key.shadow.camera.bottom = -7; key.shadow.normalBias = .035; scene.add(key)
    const fill = new THREE.DirectionalLight('#526eff', 1.65); fill.position.set(7, 4, -5); scene.add(fill)
    const bounce = new THREE.PointLight('#9eef80', 1.1, 11); bounce.position.set(0, .6, 2.4); scene.add(bounce)
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.MeshStandardMaterial({ color: '#090d12', roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.2; scene.add(ground)
    const grid = new THREE.GridHelper(60, 60, '#183288', '#151d29'); grid.position.y = -.18; scene.add(grid)
    const mat = (color: string, roughness = .7, metalness = .05) => new THREE.MeshStandardMaterial({ color, roughness, metalness })
    const box = (size: [number, number, number], color: string, position: [number, number, number]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...size), mat(color)); m.position.set(...position); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m }
    box([8.7, .24, 6.8], '#171c21', [0, -.03, 0]); box([7.7, 3.4, .16], '#202a31', [0, 1.62, -2.65]); box([1.65, 1.45, .04], '#94a9b4', [-2.25, 1.95, -2.55]); box([.055, 1.48, .06], '#11181d', [-2.25, 1.95, -2.51]); box([1.68, .055, .06], '#11181d', [-2.25, 1.95, -2.51]); box([1.2, 2.55, .08], '#0e1418', [2.45, 1.25, -2.53]); box([.06, .06, .06], '#fbd535', [2.83, 1.25, -2.43])
    const table = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, .12, 48), mat('#70665d', .58)); table.scale.z = .55; table.position.y = .82; table.castShadow = true; scene.add(table)
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, .8, 16), mat('#2d3032', .5, .55)); pedestal.position.y = .4; scene.add(pedestal)
    const envelopeMaterial = mat('#f6e6d9', .45); envelopeMaterial.emissive = new THREE.Color('#002fff'); envelopeMaterial.emissiveIntensity = .12
    const envelope = new THREE.Mesh(new THREE.BoxGeometry(.56, .025, .35), envelopeMaterial); envelope.position.set(.15, .9, .05); envelope.rotation.y = -.14; scene.add(envelope)
    const people: THREE.Group[] = []
    const makePerson = (x: number, color: string, skin: string, facing: number) => { const p = new THREE.Group(); p.position.x = x; p.rotation.y = facing; const body = new THREE.Mesh(new THREE.CapsuleGeometry(.29, .72, 5, 12), mat(color)); body.position.y = 1.05; body.castShadow = true; p.add(body); const head = new THREE.Mesh(new THREE.SphereGeometry(.24, 20, 14), mat(skin)); head.position.y = 1.83; p.add(head); const hair = new THREE.Mesh(new THREE.SphereGeometry(.245, 20, 10, 0, Math.PI * 2, 0, Math.PI * .48), mat('#17191c', .9)); hair.position.y = 1.86; p.add(hair); scene.add(p); people.push(p) }
    makePerson(-1.45, '#263947', '#bd927a', Math.PI / 2); makePerson(1.45, '#4a3836', '#caa18b', -Math.PI / 2)
    const axis = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-3.6, .13, 0), new THREE.Vector3(3.6, .13, 0)]), new THREE.LineBasicMaterial({ color: '#fbd535' })); scene.add(axis)
    const arcPoints: THREE.Vector3[] = []; for (let i = 0; i <= 64; i++) { const a = THREE.MathUtils.degToRad(-70 + i / 64 * 140); arcPoints.push(new THREE.Vector3(Math.sin(a) * 5.75, .14, Math.cos(a) * 5.75)) }
    const arc = new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPoints), new THREE.LineDashedMaterial({ color: '#526eff', dashSize: .16, gapSize: .12, transparent: true, opacity: .52 })); arc.computeLineDistances(); scene.add(arc)
    const cameraIcon = (color: string) => { const g = new THREE.Group(), m = mat(color, .32, .5); m.emissive = new THREE.Color(color); const body = new THREE.Mesh(new THREE.BoxGeometry(.42, .3, .52), m); g.add(body); const lens = new THREE.Mesh(new THREE.CylinderGeometry(.13, .16, .28, 16), m); lens.rotation.x = Math.PI / 2; lens.position.z = .36; g.add(lens); scene.add(g); return { g, m } }
    const candidates = CAMERA_ANGLES.map((d) => { const a = THREE.MathUtils.degToRad(d), c = cameraIcon('#4d5963'); c.g.position.set(Math.sin(a) * 5.3, .42, Math.cos(a) * 5.3); c.g.scale.setScalar(.72); c.g.lookAt(0, 1.1, 0); return c })
    const active = cameraIcon('#002fff'); active.g.scale.setScalar(1.12)
    const sightPositions = new Float32Array(6), sightGeo = new THREE.BufferGeometry(); sightGeo.setAttribute('position', new THREE.BufferAttribute(sightPositions, 3)); const sight = new THREE.Line(sightGeo, new THREE.LineDashedMaterial({ color: '#9eef80', dashSize: .12, gapSize: .1 })); scene.add(sight)
    const frustum = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4, 1, true), new THREE.MeshBasicMaterial({ color: '#526eff', wireframe: true, transparent: true, opacity: .28, depthWrite: false })); scene.add(frustum)
    const starPos = new Float32Array(210); for (let i = 0; i < 70; i++) { const a = Math.sin(i * 127.1) * 43758.5, r = 5 + (a - Math.floor(a)) * 6; starPos[i * 3] = Math.cos(a) * r; starPos[i * 3 + 1] = .5 + (i % 9) * .5; starPos[i * 3 + 2] = Math.sin(a) * r }
    const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3)); const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#8f9ba3', size: .022, transparent: true, opacity: .32 })); scene.add(stars)
    const resize = () => { const w = Math.max(1, container.clientWidth), h = Math.max(1, container.clientHeight); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 520 ? 47 : 38; camera.updateProjectionMatrix() }
    const observer = new ResizeObserver(resize); observer.observe(container); resize()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, params = new URLSearchParams(location.search), captureMode = params.has('capture'), qt = params.get('t')
    let forcedTime: number | null = qt === null ? null : Number(qt), raf = 0, frames = 0, fpsStart = performance.now()
    const target = new THREE.Vector3(), activePos = new THREE.Vector3(), direction = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0)
    const render = (now: number) => {
      const current = latest.current, timelineTime = forcedTime ?? current.time, loopTime = ((timelineTime % DURATION) + DURATION) % DURATION, motionTime = reduced ? 0 : loopTime, shotIndex = Math.max(0, Math.min(5, current.shotIndex)), start = SHOT_STARTS[shotIndex], end = shotIndex === 5 ? DURATION : SHOT_STARTS[shotIndex + 1], progress = Math.max(0, Math.min(1, (loopTime - start) / (end - start)))
      controls.update(); active.m.color.set(current.approachAccent); active.m.emissive.set(current.approachAccent); active.m.emissiveIntensity = .48; envelopeMaterial.emissiveIntensity = current.setup.size === 'insert' ? .85 : .12
      candidates.forEach((c, i) => { c.m.color.set(i === shotIndex ? current.approachAccent : '#4d5963'); c.m.emissive.set(i === shotIndex ? current.approachAccent : '#4d5963'); c.m.emissiveIntensity = i === shotIndex ? .55 : .05; c.g.scale.setScalar(i === shotIndex ? .88 : .72) })
      const base = THREE.MathUtils.degToRad(CAMERA_ANGLES[shotIndex]), track = current.setup.movement === 'track' && current.playing ? THREE.MathUtils.degToRad((progress - .5) * 9) : 0, handheld = current.setup.movement === 'handheld' && current.playing && !reduced ? Math.sin(motionTime * 9.3) * .025 : 0, angle = base + track + handheld
      const distance = { wide: 5.7, medium: 4.65, close: 3.6, insert: 2.65 }[current.setup.size] - (current.setup.movement === 'push' && current.playing ? progress * .42 : 0)
      activePos.set(Math.sin(angle) * distance, { eye: 1.55, low: .72, high: 3.35 }[current.setup.angle], Math.cos(angle) * distance); active.g.position.copy(activePos)
      target.set(current.setup.size === 'insert' ? .15 : 0, current.setup.size === 'insert' ? .9 : current.setup.size === 'close' ? 1.55 : 1.12, 0); active.g.lookAt(target)
      direction.copy(activePos).sub(target); const length = Math.max(.1, direction.length()); direction.normalize(); frustum.position.copy(activePos).add(target).multiplyScalar(.5); frustum.quaternion.setFromUnitVectors(up, direction); const radius = length * Math.max(.1, Math.min(.42, 17 / current.setup.lens)); frustum.scale.set(radius, length, radius)
      sightPositions.set([activePos.x, activePos.y, activePos.z, target.x, target.y, target.z]); sightGeo.attributes.position.needsUpdate = true; sight.computeLineDistances()
      people[0].position.y = reduced ? 0 : Math.sin(motionTime * .72) * .014; people[1].position.y = reduced ? 0 : Math.sin(motionTime * .72 + 1.4) * .014; stars.rotation.y = reduced ? 0 : motionTime * .01
      renderer.render(scene, camera); frames++; if (now - fpsStart > 1000) { window.__SCENE_STATS__ = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, fps: Math.round(frames * 1000 / (now - fpsStart)) }; frames = 0; fpsStart = now }
      window.__SCENE_READY__ = true; if (!captureMode && qt === null) raf = requestAnimationFrame(render)
    }
    window.__seek = (time: number) => { forcedTime = time; const current = latest.current; latest.current = { ...current, time, playing: false }; render(performance.now()); cancelAnimationFrame(raf); if (!captureMode && qt === null) forcedTime = null; latest.current = current }
    if (captureMode || qt !== null) render(performance.now()); else raf = requestAnimationFrame(render)
    return () => { cancelAnimationFrame(raf); observer.disconnect(); controls.dispose(); scene.traverse((o) => { if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Line) { o.geometry?.dispose(); const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => m?.dispose()) } }); renderer.dispose(); renderer.domElement.remove(); window.__SCENE_READY__ = false; delete window.__seek; controlsRef.current = null; cameraRef.current = null }
  }, [])
  return <div className="scene-shell"><div className="scene-poster" aria-hidden="true"><span /><span /><span /><span /></div><div ref={mount} className="scene-canvas" />{failed && <div className="scene-fallback">3D is unavailable in this browser. The viewfinder, lessons, and shot controls still work.</div>}<div className="scene-topline"><div><span className="live-dot" /><span>LIVE COVERAGE MAP</span></div><span>180° WORKING SIDE</span></div><div className="scene-axis-key"><i /> ACTION AXIS <span /> CAMERA {String(props.shotIndex + 1).padStart(2, '0')} · {props.setup.size.toUpperCase()}</div><div className="scene-caption"><MousePointer2 size={13} /><span>Drag to orbit · scroll to zoom</span></div><div className="scene-view-controls"><button type="button" onClick={rotateView} aria-label="Rotate coverage map"><RotateCw size={16} /></button><button type="button" onClick={resetView} aria-label="Reset coverage map"><RotateCcw size={16} /></button></div></div>
}
