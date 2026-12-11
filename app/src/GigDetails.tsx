import { Link, useParams } from 'react-router'
import { ApiError } from './api'
import { errorMessage, useGig } from './queries'

export default function GigDetails() {
  const { id } = useParams()
  const q = useGig(id)
  const gig = q.data

  return (
    <main>
      <p><Link to="/">← Back to programme</Link></p>
      {q.isPending && (
        <p role="status">{q.failureCount > 0
          ? `Busy. Trying again (${q.failureCount}/3)…`
          : 'Loading gig details...'}</p>
      )}
      {q.isError && (
        <div role="alert">
          <p>{q.error instanceof ApiError && q.error.status === 404
            ? '404 — Gig not found.'
            : errorMessage(q.error)}</p>
          <button type="button" onClick={() => void q.refetch()} disabled={q.isFetching}>
            Try again
          </button>
        </div>
      )}
      {gig && (
        <article className="gig-card">
          <h2>{gig.artist || 'Unknown artist'}</h2>
          {gig.image && (
            <img src={gig.image} alt={gig.artist || 'Festival artist'}
              onError={event => { event.currentTarget.hidden = true }} />
          )}
          <p>Date: {gig.day || 'Not available'}</p>
          <p>Time: {gig.start || 'Not available'}</p>
          <p>Stage: {gig.stage || 'Not available'}</p>
          <p>Genre: {gig.genre || 'Not available'}</p>
          <p>Duration: {gig.length_min ?? 'Unknown'} minutes</p>
          <h3>Band members</h3>
          {Array.isArray(gig.members) && gig.members.length > 0 ? (
            <ul>{gig.members.map((member, index) => <li key={index}>{member}</li>)}</ul>
          ) : <p>No member information available.</p>}
        </article>
      )}
    </main>
  )
}
