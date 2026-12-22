import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


/* feladat: learning-vanilla kódot át kell alakítani React-ba. Ez egy CSS nélküli leckeszámláló */

function App() {
  let [isNoticeVisible, setIsNoticeVisible] = useState(true)
  let [data, setData] = useState(getLessonData())
  let [Filter, onChange] = useState('all')
  let visibleLessons = data.filter((lesson) => {
    if (Filter === 'all') {
      return true
    }
    if (Filter === 'incomplete') {
      return !lesson.isReady
    }
    if (Filter === 'complete') {
      return lesson.isReady
    }
  })
  function toggleLessons(id) {
    setData
    (data.map((lesson) => 
      lesson.id === id ? { ...lesson, isReady: !lesson.isReady } : lesson
    ))
  }
  {/* sima zárójel adja vissza a JSX-et. */ }
  return ( /* ez egy nagy function (App), ami returnol minden dolgot, ebből EGYETLEN egy van,
    minden más csak tagként megkapja a függvényt, amin belül van egy return */
    <div className="app">
      <LessonData finishedLessonCount={data.filter((lesson) => lesson.isReady).length} totalLessonCount={data.length} timeRemaining={data.filter((lesson) => !lesson.isReady).reduce((total, lesson) => total + lesson.minutes, 0)} />
      <h1>Leckéim</h1>
      {isNoticeVisible && (
        <div className="notice">
          <p>Üdv újra! Ott folytatod, ahol abbahagytad.</p>
          <button type="button" onClick={() => setIsNoticeVisible(false)}>X</button>
        </div>
      ) }
      <LessonFilter Filter={Filter} onChange={onChange} />
      {visibleLessons.map((lesson) => (
      <LessonItem
      key={lesson.id}
      title={lesson.title}
      minutes={lesson.minutes}
      isReady={lesson.isReady}
      onToggle={() => toggleLessons(lesson.id)}
      />
  ))}
        </div>
  )
}
{/* a map kirendereli a kártyákat, vagyis a lessonitem elemeit */ }
function LessonFilter({ Filter, onChange }) {
  return (
    <div className="lesson-filter">
      <button type="button" onClick={() => onChange('all')}>
        Mind
      </button>
      <button type="button" onClick={() => onChange('incomplete')}>
        Hátralévő
      </button>
      <button type="button" onClick={() => onChange('complete')}>
        Kész
      </button>
    </div>
  )
}
////////////////////////////////////////////////////////////////////////////////////////////////////ez már nincs benne a kódban, de a kommentekből látszik, 
// hogy a LessonItem komponens egy leckét jelenít meg. A LessonData komponens pedig az összes lecke adatait jeleníti meg, például hány lecke van kész és mennyi idő van hátra.
function LessonItem({ title, minutes, isReady, onToggle }) {
  return (
    <article className="lesson-item">
      <h2>{title}</h2>
      <p>{minutes} perc</p>
      <button type="button" className="lesson-button" onClick={onToggle}>
        {isReady ? 'Kész' : 'Visszavonás'}
      </button>
    </article>
  )
}
function getLessonData() {
  return [
    { id: 1, title: 'HTML szemantika', minutes: 25, isReady: true },
    { id: 2, title: 'CSS Flexbox', minutes: 40, isReady: true },
    { id: 3, title: 'Harmadik lecke', minutes: 15, isReady: true },
    { id: 4, title: 'JavaScript tömbfüggvények', minutes: 35, isReady: false },
    { id: 5, title: 'React komponensek', minutes: 30, isReady: false },
    { id: 6, title: 'State és props', minutes: 45, isReady: false }
  ]
} /* csak komponens nevek kezdődnek nagybetűvel, a getLessonData csak adatokat ad majd át */
function LessonData({ finishedLessonCount, totalLessonCount, timeRemaining }) {
  return (
    <div className="lesson-data">
      <p>{finishedLessonCount} / {totalLessonCount} lecke kész · még {timeRemaining} perc van hátra</p>
    </div>
  )
}





export default App
