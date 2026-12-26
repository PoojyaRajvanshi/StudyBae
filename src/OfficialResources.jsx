import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { COURSES, getModule } from './data/courses'
import { loadWatched, setWatched } from './data/watched'

// Explicit mapping: a CS50 Web topic index is NOT its week number.
export const TOPIC_WEEKS = {
  python: [[0],[1],[2],[3],[4],[5],[6],[7],[8],[9]],
  web: [[0,1],[2],[3],[4],[5],[6],[7],[8],[]],
  ai: [[0],[1],[2],[3],[4],[5],[6]],
}
const LINKS = [['videoUrl','Watch official lecture'],['weekUrl','Week page'],['notesUrl','Notes'],['slidesUrl','Slides'],['assignmentUrl','Assignment']]

export default function OfficialResources({ courseId, index }) {
  const [, refresh] = useState(0)
  const weeks = TOPIC_WEEKS[courseId]?.[index]
  if (!weeks) return null
  const watched = loadWatched()
  if (!weeks.length) return <a className="official-course-link" href={COURSES.find(c => c.id === courseId).homeUrl} target="_blank" rel="noreferrer">Final project: see the official course page <ExternalLink size={13}/></a>
  return <div>{weeks.map(w => {
    const m = getModule(`${courseId}-w${w}`)
    return <p key={m.id}><b>Week {w}: {m.title}</b>{' '}
      {LINKS.filter(([k]) => m[k]).map(([k,label]) => <a key={k} className="official-course-link" style={{marginRight:12}} href={m[k]} target="_blank" rel="noreferrer">{label} <ExternalLink size={13}/></a>)}
      <label><input type="checkbox" checked={!!watched?.[m.id]} disabled={!watched} onChange={e => { if (!setWatched(m.id, e.target.checked)) window.alert('Could not save on this device.'); refresh(n => n + 1) }}/> Lecture watched</label></p>
  })}<small>Lectures and assignments are hosted by Harvard CS50. The lesson below is Study Bae material.</small></div>
}
