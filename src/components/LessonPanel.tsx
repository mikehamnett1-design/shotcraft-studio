import { ArrowRight, Check, CheckCircle2, Circle, FlaskConical, Lightbulb, AlertTriangle } from 'lucide-react'
import type { Lesson } from '../data/curriculum'
type Props = { lesson: Lesson; index: number; total: number; completed: boolean; onComplete: () => void; onNext: () => void; onDrill: () => void }
export default function LessonPanel({ lesson, index, total, completed, onComplete, onNext, onDrill }: Props) {
  return <article className="lesson-panel" key={lesson.id}>
    <div className="lesson-meta"><span>LESSON {String(index + 1).padStart(2, '0')}</span><span>{lesson.duration}</span><span>FIELD MANUAL</span></div>
    <p className="lesson-question">{lesson.question}</p><h1>{lesson.title}</h1>
    <div className="principle-line"><Lightbulb size={19} /><strong>{lesson.principle}</strong></div><p className="lesson-explanation">{lesson.explanation}</p>
    <section className="method-section"><h2>Working method</h2><ol>{lesson.recipe.map((step, stepIndex) => <li key={step}><span>{stepIndex + 1}</span><p>{step}</p></li>)}</ol></section>
    <section className="scene-example"><span>ON PICTURE</span><p>{lesson.example}</p></section>
    <section className="mistakes-section"><h2><AlertTriangle size={16} /> Common failure modes</h2><ul>{lesson.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul></section>
    <section className="drill-panel"><div className="drill-icon"><FlaskConical size={20} /></div><div><span>TRY IT IN THE SCENE</span><p>{lesson.drill}</p><button type="button" className="text-action" onClick={onDrill}>{lesson.drillAction}<ArrowRight size={15} /></button></div></section>
    <div className="lesson-footer"><button type="button" className={`complete-button ${completed ? 'is-complete' : ''}`} onClick={onComplete}>{completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}{completed ? 'Lesson completed' : 'Mark lesson complete'}{completed && <Check size={15} />}</button><button type="button" className="next-button" onClick={onNext}>{index === total - 1 ? 'Back to first lesson' : 'Next lesson'}<ArrowRight size={17} /></button></div>
  </article>
}
