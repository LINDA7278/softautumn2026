<<<<<<< HEAD
import { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router'
import { getGigs } from './api'
import type { Gig } from './api'
import GigDetails from './GigDetails'
 
const stages = ['all', 'Pihalava', 'Rantalava', 'Navetta']
 
function readStars(): string[] {
  try {
    const saved = JSON.parse(
      localStorage.getItem('starred-gigs') || '[]'
    )
 
    return Array.isArray(saved)
      ? saved.filter((id): id is string => typeof id === 'string')
      : []
  } catch {
    return []
  }
}
 
interface GigCardProps {
  gig: Gig
  starred: boolean
  onStar: (id: string) => void
}
 
function GigCard({ gig, starred, onStar }: GigCardProps) {
  return (
<li className="gig-card">
<h3>
<Link to={`/item/${gig.id}`}>
          {gig.artist || 'Unknown artist'}
</Link>
</h3>
 
      {gig.image && (
<img
          src={gig.image}
          alt={gig.artist || 'Festival artist'}
          loading="lazy"
          onError={event => {
            event.currentTarget.hidden = true
          }}
        />
      )}
 
      <p>Date: {gig.day || 'Not available'}</p>
<p>Time: {gig.start || 'Not available'}</p>
<p>Stage: {gig.stage || 'Not available'}</p>
<p>Genre: {gig.genre || 'Not available'}</p>
<p>Duration: {gig.length_min ?? 'Unknown'} minutes</p>
 
      <button
        type="button"
        className="star-button"
        aria-pressed={starred}
        aria-label={`Star ${gig.artist}`}
        onClick={() => onStar(gig.id)}
>
        {starred ? '★ Starred' : '☆ Star'}
</button>
</li>
  )
}
 
function App() {
  const [gigs, setGigs] = useState<Gig[]>([])
  const [stage, setStage] = useState('all')
  const [starred, setStarred] = useState<string[]>(readStars)
  const [starredOnly, setStarredOnly] = useState(false)
  const [nextCursor, setNextCursor] = useState<string | null>(null)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)
 
  useEffect(() => {
    const controller = new AbortController()
 
    async function loadProgramme() {
      setLoading(true)
      setError('')
 
      try {
        const data = await getGigs(null, controller.signal)
 
        if (!Array.isArray(data.items)) {
          throw new Error('Invalid programme data')
        }
 
        if (!controller.signal.aborted) {
          setGigs(data.items)
          setTotal(data.total)
          setNextCursor(data.next || null)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load the programme. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }
 
    void loadProgramme()
 
    return () => controller.abort()
  }, [retryKey])
 
  useEffect(() => {
    try {
      localStorage.setItem(
        'starred-gigs',
        JSON.stringify(starred)
      )
    } catch {
      // Continue if local storage is unavailable.
    }
  }, [starred])
 
  function toggleStar(id: string) {
    setStarred(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    )
  }
 
  async function loadMore() {
    if (!nextCursor || loading) return
 
    setLoading(true)
    setError('')
 
    try {
      const data = await getGigs(nextCursor)
 
      if (!Array.isArray(data.items)) {
        throw new Error('Invalid programme data')
      }
 
      setGigs(previous => [...previous, ...data.items])
      setTotal(data.total)
      setNextCursor(data.next || null)
    } catch {
      setError('Unable to load more gigs. Please try again.')
    } finally {
      setLoading(false)
    }
  }
 
  function retry() {
    if (gigs.length > 0 && nextCursor) {
      void loadMore()
    } else {
      setRetryKey(previous => previous + 1)
    }
  }
 
  const filteredGigs = gigs.filter(gig => {
    const matchesStage =
      stage === 'all' || gig.stage === stage
 
    const matchesStar =
      !starredOnly || starred.includes(gig.id)
 
    return matchesStage && matchesStar
  })
 
  return (
<>
<header>
<h1>Festival Programme</h1>
 
        <nav>
<a href="../index.html">Home</a>
<a href="../about.html">About</a>
<NavLink to="/">Programme</NavLink>
<a href="../contact.html">Contact</a>
</nav>
</header>
 
      <Routes>
<Route
          path="/"
          element={
<main>
<h2>Explore the festival gigs</h2>
 
              <p>
                Discover artists, stages and performance times.
                Star your favourite gigs to create your own programme.
</p>
 
              <div
                className="filter-controls"
                role="group"
                aria-label="Filter programme by stage"
>
                {stages.map(item => (
<button
                    key={item}
                    type="button"
                    aria-pressed={stage === item}
                    onClick={() => setStage(item)}
>
                    {item === 'all' ? 'All stages' : item}
</button>
                ))}
</div>
 
              <div className="star-filter">
<label htmlFor="starred-only">
<input
                    type="checkbox"
                    id="starred-only"
                    checked={starredOnly}
                    onChange={event =>
                      setStarredOnly(event.target.checked)
                    }
                  />
                  Show only starred gigs
</label>
</div>
 
              <p id="programme-status" role="status">
                {loading
                  ? 'Loading programme...'
                  : error
                    ? error
                    : gigs.length === 0
                      ? 'No gigs available.'
                      : filteredGigs.length === 0
                        ? 'No matching gigs found.'
                        : `Showing ${filteredGigs.length} matching gigs. ${gigs.length} of ${total} gigs loaded.`}
</p>
 
              <ul
                id="programme-list"
                className="programme-list"
>
                {filteredGigs.map(gig => (
<GigCard
                    key={gig.id}
                    gig={gig}
                    starred={starred.includes(gig.id)}
                    onStar={toggleStar}
                  />
                ))}
</ul>
 
              {nextCursor && !error && (
<button
                  type="button"
                  id="show-more"
                  disabled={loading}
                  onClick={() => void loadMore()}
>
                  {loading ? 'Loading...' : 'Show more'}
</button>
              )}
 
              {error && (
<button
                  type="button"
                  id="retry-button"
                  disabled={loading}
                  onClick={retry}
>
                  Try again
</button>
              )}
</main>
          }
        />
 
        <Route
          path="/item/:id"
          element={<GigDetails />}
        />
 
        <Route
          path="*"
          element={
<main>
<h2>404 — Page not found</h2>
<p>This page does not exist.</p>
<Link to="/">Back to programme</Link>
</main>
          }
        />
</Routes>
 
      <footer>
<p>© Pohjanpiha Festival</p>
</footer>
</>
  )
}
 
export default App
=======
function App() {
  return (
<main>
<h1>Pohjanpiha Festival</h1>
<h2>Festival Programme</h2>
<p>Explore the festival gigs.</p>
</main>
  )
}
 
export default App
>>>>>>> 89d687a (Add campaign feature to homepage)
