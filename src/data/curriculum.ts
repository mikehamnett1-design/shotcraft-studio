export type Lesson = { id: string; title: string; shortTitle: string; duration: string; question: string; principle: string; explanation: string; recipe: string[]; example: string; mistakes: string[]; drill: string; drillAction: string; setupTime: number }

export const lessons: Lesson[] = [
  {
    id: 'intent', title: 'Find the scene’s dramatic job', shortTitle: 'Scene intent', duration: '7 min',
    question: 'What must change for the audience?', principle: 'Choose shots for the turn, not for a coverage checklist.',
    explanation: 'Before choosing a lens, describe the scene as a change: trust becomes suspicion, freedom becomes obligation, ignorance becomes recognition. Then choose whose experience the camera should privilege. Shot choices become coherent when every framing, move, and cut serves that change.',
    recipe: ['Write the audience’s before → after state in one plain sentence.', 'Name whose point of view matters now; it can shift during the scene.', 'Identify the decisive look, action, or revelation that turns the scene.', 'List what must remain clear: geography, performance, object, or subtext.'],
    example: 'Two friends meet in a closed café. If the scene is about an offer becoming leverage, the envelope matters less than the moment one friend understands its power. Your best close-up may belong to the listener, not the person speaking.',
    mistakes: ['Shooting every line with equal emphasis', 'Choosing a style before naming the turn', 'Assuming the speaker is always the subject'],
    drill: 'Compare Observe and Suspense. The story beats stay fixed, but the point of view and visual pressure change. Which version makes the power shift clearest?', drillAction: 'Load the neutral scene', setupTime: 0,
  },
  {
    id: 'entrances-exits', title: 'Design the first and last image', shortTitle: 'Scene entrances & exits', duration: '9 min',
    question: 'Where does the scene truly begin—and when is it over?', principle: 'Enter on meaningful change; leave after the meaning lands.',
    explanation: 'The opening shot sets a question, a point of view, and a level of orientation. A wide establishing shot is useful when place matters, but it is not compulsory. The closing shot should let a decision, reaction, or consequence register. “Start late, leave early” is a useful test, not permission to remove essential understanding.',
    recipe: ['Write the question the first frame asks and the thought the final frame leaves behind.', 'Choose to orient, intrigue, or deliberately disorient—and know which you are doing.', 'Enter on a disturbance, choice, or new behavior rather than routine arrival by default.', 'Hold the final reaction or result long enough to register, then choose the transition out.'],
    example: 'Skip the exterior and car arrival. Begin on an untouched cup with an envelope already on the table; a door opens off-screen. End on the envelope remaining behind after both friends leave. The first and last objects now carry the scene’s changed relationship.',
    mistakes: ['Using a generic exterior from habit', 'Beginning with logistics the audience does not need', 'Cutting away before the final reaction registers'],
    drill: 'Seek the Arrival and Exit frames. Compare Observe with Intimacy, then preview a fade and a match cut at the exit. Notice how each changes the boundary between scenes.', drillAction: 'Compare the first and last shots', setupTime: 11.2,
  },
  {
    id: 'scale', title: 'Use shot size to allocate attention', shortTitle: 'Shot size & detail', duration: '8 min',
    question: 'How close does the audience need to be?', principle: 'Every new scale should reveal new information or emotion.',
    explanation: 'Wide shots prioritize geography and relationships. Medium shots make gesture and interaction readable. Close-ups privilege thought and reaction. Inserts isolate details that the story needs. Scale is relative to the subject and sequence: a close-up gains force when you have earned it, not when every shot is close.',
    recipe: ['Use wide views when position, distance, or group dynamics carry meaning.', 'Use medium views when hands, posture, and interaction must read together.', 'Reserve close-ups for shifts in thought, recognition, vulnerability, or power.', 'Insert only details the audience must notice or remember—and make them readable.'],
    example: 'At the envelope reveal, cutting from a balanced two-shot to an insert tells us exactly where to look. Returning to the recipient’s close-up—not the speaker’s—turns the object into a psychological event.',
    mistakes: ['Moving closer without a narrative reason', 'Using inserts as decoration', 'Shooting an entire scene at one emotional distance'],
    drill: 'At 7.2 seconds, switch the envelope between Wide and Insert. Then restore Insert and watch how clearly the information lands.', drillAction: 'Isolate the story detail', setupTime: 7.2,
  },
  {
    id: 'lens-angle', title: 'Shape perspective with lens and angle', shortTitle: 'Lens & angle', duration: '10 min',
    question: 'How should space and power feel?', principle: 'Camera position creates perspective; focal length shapes the field of view.',
    explanation: 'Moving the camera changes the relative size of near and far objects. Zooming from the same position does not create the same perspective. Lens feel also depends on sensor size and framing. High and low angles can suggest vulnerability or dominance, but context matters more than a fixed symbolic dictionary.',
    recipe: ['Choose camera distance for the relationship you want, then choose focal length for the frame.', 'Test how foreground and background separate or compress before committing.', 'Use eye level for direct engagement; use high or low angles for a specific dramatic effect.', 'State lens values with sensor or format in a real shot list, especially across camera packages.'],
    example: 'A close, wide lens can make the offer feel invasive because the envelope and face occupy the same exaggerated space. A distant long lens can make the recipient feel observed and trapped between compressed layers.',
    mistakes: ['Saying “50mm looks natural” without a format', 'Zooming when the intended change is perspective', 'Using low angle as automatic shorthand for power'],
    drill: 'At 4.8 seconds, compare 24 mm with 85 mm. Then switch between eye, low, and high angles while keeping the shot size fixed.', drillAction: 'Test the refusal close-up', setupTime: 4.8,
  },
  {
    id: 'composition', title: 'Compose and move with motivation', shortTitle: 'Composition & movement', duration: '9 min',
    question: 'Where should the eye go—and why should the camera move?', principle: 'A camera move should change knowledge, relationship, or energy.',
    explanation: 'Headroom, look room, leading lines, depth, and balance guide attention. Movement adds time to composition: a push can tighten psychological pressure, a track can preserve a relationship, and handheld movement can introduce human instability. None is inherently more cinematic than a well-chosen static frame.',
    recipe: ['Give the subject useful look room unless imbalance is the intended statement.', 'Use foreground and background to create relationships, not visual clutter.', 'Name what changes during a move before adding it to the shot list.', 'Check the start and end frames of every move, including focus and occlusion.'],
    example: 'A slow push during the refusal changes the two-shot into a single, gradually excluding the speaker. The move expresses the recipient withdrawing; a generic orbit would only add motion.',
    mistakes: ['Adding movement because a scene feels static', 'Ignoring the move’s final composition', 'Centering every subject without considering tension'],
    drill: 'At 2.4 seconds, switch from Static to Push and Track. Watch both the monitor and the moving camera in the coverage map.', drillAction: 'Motivate the two-shot', setupTime: 2.4,
  },
  {
    id: 'continuity', title: 'Build coverage that preserves orientation', shortTitle: 'Coverage & continuity', duration: '11 min',
    question: 'Can the audience follow who, where, and which direction?', principle: 'Continuity is a storytelling system, not a collection of prohibitions.',
    explanation: 'The 180-degree guideline protects consistent screen direction around an action axis. Eyelines connect separate shots, and matching action hides joins. The 30-degree guideline helps avoid a jumpy same-subject edit. You can cross a line deliberately, but reorient the audience through a neutral shot, a visible move, or a new master.',
    recipe: ['Draw the action axis and place the master camera before designing coverage.', 'Preserve eyeline height, look room, and screen direction across shot/reverse-shot.', 'Change size and angle meaningfully between same-subject shots; test the edit.', 'Break a continuity convention only when the audience can read the intended effect.'],
    example: 'The coverage map keeps candidate cameras on one side of the friends’ axis. If the exit crosses that line, use a wide re-establishing view so the new left/right relationship is understood rather than mistaken for a continuity error.',
    mistakes: ['Crossing the axis invisibly between close-ups', 'Reversing look room or eyelines', 'Shooting “the rule” instead of testing the audience’s orientation'],
    drill: 'Play the Observe plan and use the 3D map to follow each active camera. Rotate the map to inspect the action axis and camera positions.', drillAction: 'Inspect continuous coverage', setupTime: 0,
  },
  {
    id: 'editing', title: 'Cut on thought, action, and rhythm', shortTitle: 'Editing rhythm', duration: '9 min',
    question: 'When does the audience want the next image?', principle: 'Cut when attention or meaning changes—not simply when dialogue ends.',
    explanation: 'A cut can follow a look, a gesture, a realization, a new sound, or a question that demands another image. Matching action creates physical continuity; reaction shots create psychological continuity. Rhythm comes from the pattern and duration of shots, so constant fast cutting is not the same as momentum.',
    recipe: ['Mark the exact frame where new information or intention appears.', 'Test cutting on action, just before it, or holding for the reaction.', 'Let important thoughts finish in the current shot before moving on.', 'Alternate compression and breathing room; judge rhythm against the scene’s turn.'],
    example: 'Cut to the recipient just before the refusal is spoken and the line becomes an attack on them. Hold through the line and cut after their look drops, and the scene becomes about the consequence.',
    mistakes: ['Cutting mechanically on every line', 'Confusing shorter shots with stronger pacing', 'Leaving no room for recognition or anticipation'],
    drill: 'At 9.6 seconds, compare a held static Close-up with a Track into the decision. Add a custom shot marker where you feel the audience’s attention changes.', drillAction: 'Hold the decision shot', setupTime: 9.6,
  },
  {
    id: 'transitions', title: 'Use transitions to connect meaning', shortTitle: 'Transitions', duration: '10 min',
    question: 'What relationship should this join create?', principle: 'A transition is punctuation, not decoration.',
    explanation: 'A cut presents an immediate change. Dissolves often soften a boundary or suggest linkage and passage; fades create firmer chapter-like separations. Match cuts connect shape, movement, or idea across different images. Whip transitions can preserve energy or conceal a join. Smash cuts create abrupt contrast. These meanings depend on context, so test the specific pair of shots.',
    recipe: ['Define the relationship: continuous action, new time, new place, parallel idea, or contrast.', 'Choose the simplest join that expresses it—usually a cut.', 'For match cuts, align a specific visual or conceptual element on both sides.', 'Check the outgoing tail and incoming head, including sound, before adding a transition effect.'],
    example: 'A dissolve from the abandoned envelope to a similar legal document can suggest a continuing conflict across time. A hard cut preserves a jolt. A fade to black makes the café scene feel closed before the next chapter.',
    mistakes: ['Using dissolves to repair unrelated footage', 'Giving every scene change a different effect', 'Assuming a transition has one universal meaning'],
    drill: 'At 11.2 seconds, preview Cut, Dissolve, Match cut, Whip pan, Smash cut, and Fade. Read each result as a different relationship with the next scene.', drillAction: 'Preview the scene exit', setupTime: 11.2,
  },
  {
    id: 'shot-list', title: 'Turn intention into a usable shot list', shortTitle: 'Shot list & QC', duration: '8 min',
    question: 'Can another person execute the visual plan?', principle: 'A shot list records decisions and dependencies, not just camera settings.',
    explanation: 'For each shot, record the story purpose, subject and action, size, angle, movement, lens or field of view, transition, and practical needs. Group setups to make the shoot feasible without losing the scene’s dramatic order. On set, protect the essential shots first, then use the edit to test whether the plan still serves the scene.',
    recipe: ['Give every shot a dramatic job and a clear start/end action.', 'Include cast, blocking, lens/format, support, lighting, sound, and safety dependencies.', 'Mark must-have coverage versus optional embellishment before the schedule tightens.', 'Version the list, check continuity in the edit, and revise rather than defending the plan.'],
    example: '“CU, 85 mm” is incomplete. “CU recipient, eye level, static: hold through refusal until look drops; must-have; 85 mm on full-frame; eyeline camera-left” tells the crew what the shot must accomplish.',
    mistakes: ['Listing equipment without dramatic purpose', 'Ignoring setup dependencies and scheduling', 'Treating the shot list as more important than the observed performance'],
    drill: 'Export your shot list, then confirm that every custom marker and camera choice has a reason tied to the scene.', drillAction: 'Export the current shot list', setupTime: 0,
  },
]

export type ShotSize = 'wide' | 'medium' | 'close' | 'insert'
export type ShotAngle = 'eye' | 'low' | 'high'
export type CameraMovement = 'static' | 'push' | 'track' | 'handheld'
export type TransitionId = 'cut' | 'dissolve' | 'match' | 'whip' | 'smash' | 'fade'
export type ShotSetup = { size: ShotSize; angle: ShotAngle; movement: CameraMovement; lens: number; transition: TransitionId }
export type Approach = { id: string; name: string; description: string; rhythm: string; principle: string; accent: string; shots: Array<ShotSetup & { note: string }> }

export const approaches: Approach[] = [
  { id: 'observe', name: 'Observe', description: 'Clear geography, patient holds, reactions before emphasis.', rhythm: 'Patient coverage · restrained movement', principle: 'Let behavior reveal the power shift.', accent: '#9EEF80', shots: [
    { size: 'wide', angle: 'eye', movement: 'static', lens: 28, transition: 'cut', note: 'Establish both figures, the door, and the envelope before the offer.' },
    { size: 'medium', angle: 'eye', movement: 'static', lens: 35, transition: 'cut', note: 'Hold the offer in a balanced two-shot so the relationship stays visible.' },
    { size: 'close', angle: 'eye', movement: 'static', lens: 50, transition: 'cut', note: 'Let the refusal land on the listener rather than the speaker.' },
    { size: 'insert', angle: 'high', movement: 'push', lens: 65, transition: 'cut', note: 'Isolate the envelope only when its meaning changes.' },
    { size: 'close', angle: 'eye', movement: 'push', lens: 65, transition: 'cut', note: 'Move closer as the recipient understands the leverage.' },
    { size: 'wide', angle: 'eye', movement: 'static', lens: 28, transition: 'fade', note: 'Return to altered geography and hold the empty space after the exit.' },
  ]},
  { id: 'intimacy', name: 'Intimacy', description: 'Human detail, near eyelines, incomplete gestures and silence.', rhythm: 'Close observation · gentle pushes', principle: 'Start inside the relationship, then orient as needed.', accent: '#F6E6D9', shots: [
    { size: 'insert', angle: 'eye', movement: 'static', lens: 65, transition: 'dissolve', note: 'Begin on two cooling cups; let the off-screen door create the question.' },
    { size: 'medium', angle: 'eye', movement: 'push', lens: 40, transition: 'cut', note: 'Drift toward the offer as one friend reaches across the table.' },
    { size: 'close', angle: 'eye', movement: 'static', lens: 85, transition: 'cut', note: 'Hold the recipient’s tiny resistance instead of covering the dialogue.' },
    { size: 'insert', angle: 'high', movement: 'push', lens: 85, transition: 'match', note: 'Match the recipient’s hand withdrawing to the envelope left behind.' },
    { size: 'close', angle: 'eye', movement: 'push', lens: 85, transition: 'cut', note: 'Stay close enough to catch the decision before it is spoken.' },
    { size: 'medium', angle: 'eye', movement: 'track', lens: 40, transition: 'dissolve', note: 'Follow a few steps, then let the softened join carry the emotional aftermath.' },
  ]},
  { id: 'suspense', name: 'Suspense', description: 'Restricted information, compressed space, uneven visual pressure.', rhythm: 'Withheld views · pressured close-ups', principle: 'Make each revelation alter what the audience fears.', accent: '#FBD535', shots: [
    { size: 'wide', angle: 'low', movement: 'static', lens: 24, transition: 'fade', note: 'Open on a room that feels too large and partially obscured.' },
    { size: 'medium', angle: 'low', movement: 'track', lens: 35, transition: 'cut', note: 'Track just enough to let the envelope enter before its owner.' },
    { size: 'close', angle: 'low', movement: 'static', lens: 85, transition: 'cut', note: 'Give the refuser visual weight while withholding the other reaction.' },
    { size: 'insert', angle: 'high', movement: 'push', lens: 85, transition: 'smash', note: 'Use an abrupt insert to make the information feel like a trap closing.' },
    { size: 'close', angle: 'eye', movement: 'handheld', lens: 70, transition: 'cut', note: 'Introduce small instability only after control has shifted.' },
    { size: 'wide', angle: 'low', movement: 'static', lens: 24, transition: 'fade', note: 'Hold the distant frame; deny the audience a comforting resolution.' },
  ]},
  { id: 'momentum', name: 'Momentum', description: 'Decisive angles, motivated moves, sharp contrasts and links.', rhythm: 'Active coverage · graphic joins', principle: 'Carry energy through choices rather than indiscriminate cutting.', accent: '#002fff', shots: [
    { size: 'wide', angle: 'eye', movement: 'track', lens: 24, transition: 'smash', note: 'Enter directly on movement toward the table; establish geography in motion.' },
    { size: 'medium', angle: 'eye', movement: 'track', lens: 28, transition: 'whip', note: 'Use the offer’s gesture to motivate a fast lateral transition.' },
    { size: 'close', angle: 'low', movement: 'handheld', lens: 40, transition: 'cut', note: 'Meet the refusal with a direct, physically alert close-up.' },
    { size: 'insert', angle: 'high', movement: 'push', lens: 65, transition: 'match', note: 'Match the hand’s direction into the envelope detail to preserve flow.' },
    { size: 'close', angle: 'eye', movement: 'push', lens: 50, transition: 'cut', note: 'Push decisively when the recipient chooses a response.' },
    { size: 'wide', angle: 'eye', movement: 'track', lens: 24, transition: 'smash', note: 'Release into a moving wide, then use a sharp contrast into the next scene.' },
  ]},
]

export const productions = [
  { id: 'dialogue', name: 'Dialogue & drama', focus: 'Performance and point of view', guidance: 'Protect the turn rather than recording every line from every angle. Use a master for geography, then prioritize decisive reactions, meaningful singles, and eyelines. Enter scenes when behavior changes and hold the final consequence.', deliver: 'Lined script, blocking diagram, must-have reactions, continuity notes, opening/closing-frame references.' },
  { id: 'action', name: 'Action & movement', focus: 'Geography, causality, and impact', guidance: 'Establish the space and objective before fragmentation. Show cause and effect in readable order, preserve screen direction, and vary scale for physical clarity. Use fast transitions only when the audience can still parse the action.', deliver: 'Previz/storyboards, axis map, stunt and safety dependencies, insert list, speed/ramp and transition notes.' },
  { id: 'documentary', name: 'Documentary & interview', focus: 'Access, evidence, and ethical framing', guidance: 'Design coverage around unfolding reality. Maintain an observational master, listen for narrative turns, and collect truthful context and reactions. Avoid using inserts or transitions to manufacture an event or relationship that did not exist.', deliver: 'Priority moments, location release/logistics, contextual cutaways, archival source notes, continuity and ethics review.' },
  { id: 'commercial', name: 'Commercial & product', focus: 'Readability, desire, and brand rhythm', guidance: 'Make the product’s defining feature readable immediately. Build a visual progression rather than a montage of equal beauty shots. Match transitions to material, movement, or brand idea, and reserve time for the final packshot and message.', deliver: 'Boardomatic, product insert list, motion-control/focus needs, end-frame duration, aspect-ratio and cutdown variants.' },
  { id: 'vertical', name: 'Vertical & social', focus: 'Immediate attention and small-screen clarity', guidance: 'Open on the consequential image, not a slow build already consumed by the feed. Favor clear silhouettes, readable details, and safe text zones. Test close-ups on a phone and use transitions that survive compression and silent viewing.', deliver: '9:16 compositions, first-frame test, caption-safe references, alternate opening hooks, platform-specific durations.' },
  { id: 'animation', name: 'Animation & motion design', focus: 'Graphic continuity and precise visual rhythm', guidance: 'Plan anticipation, action, and reaction at the shot-design stage. Use camera language only when it serves the animated world. Match cuts and morph-like transitions can carry meaning, but their shared shapes and motion vectors must be designed on both sides.', deliver: 'Storyboard/animatic, layout keys, camera-move data, frame-accurate transition guides, handles and revision references.' },
]

export const glossary = [
  ['Establishing shot', 'A shot that clarifies place, geography, time, or relationships; it need not always be an exterior wide.'],
  ['Wide shot', 'A scale that prioritizes environment, blocking, distance, or the subject’s relationship to surrounding space.'],
  ['Medium shot', 'A scale that keeps body language and interaction readable while retaining some environmental context.'],
  ['Close-up', 'A scale that privileges expression, thought, reaction, or another story-critical part of the subject.'],
  ['Insert', 'A separate shot isolating a detail the audience must notice, read, or understand.'],
  ['Two-shot', 'A composition containing two subjects, useful for preserving their spatial and dramatic relationship.'],
  ['Over-the-shoulder', 'A shot framed across one subject toward another, combining foreground relationship with the visible subject’s response.'],
  ['POV shot', 'A shot representing a character’s optical viewpoint; distinct from simply following their psychological perspective.'],
  ['Eyeline', 'The implied direction of a subject’s gaze, used to connect them with another subject or off-screen space.'],
  ['Look room', 'Space in the frame ahead of a subject’s gaze, often used to make the composition feel open and intelligible.'],
  ['180-degree guideline', 'Keeping cameras on one side of an action axis to maintain consistent screen direction and spatial relationships.'],
  ['30-degree guideline', 'A heuristic for changing camera angle sufficiently between same-subject shots to avoid an unwanted jump-cut effect.'],
  ['Match on action', 'A cut that continues a gesture or movement across two shots, helping the join feel physically continuous.'],
  ['Reaction shot', 'A shot of a response to action or dialogue, often more revealing than coverage of the event itself.'],
  ['Cutaway', 'A shot outside the immediate main action used for information, perspective, compression, or editorial bridging.'],
  ['Match cut', 'A transition linking two images through similar shape, composition, movement, sound, or idea.'],
  ['Dissolve', 'An overlap between outgoing and incoming images, often used for linkage or softened temporal/spatial change.'],
  ['Fade', 'A transition through black or another solid field, commonly creating a firm scene or chapter boundary.'],
  ['Smash cut', 'An intentionally abrupt cut creating contrast, shock, interruption, or comic effect.'],
  ['Whip transition', 'A fast blurred move between views that can sustain energy, suggest a sweep, or conceal a join.'],
  ['J-cut / L-cut', 'An audio-led join where the next scene’s sound arrives early or the previous scene’s sound continues under the new image.'],
  ['Shot list', 'A practical plan recording each shot’s dramatic purpose, technical setup, action, dependencies, and priority.'],
]
