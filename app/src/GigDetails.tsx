import { useEffect, useState } from 'react'

import { Link, useParams } from 'react-router'

import { getGig } from './api'

import type { Gig } from './api'
 
function GigDetails() {

  const { id } = useParams()

  const [gig, setGig] = useState<Gig | null>(null)

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState('')

  const [retry, setRetry] = useState(0)
 
  useEffect(() => {

    const controller = new AbortController()
 
    async function loadGig() {

      setLoading(true)

      setError('')

      setGig(null)
 
      try {

        if (!id) {

          throw new Error('Gig not found.')

        }
 
        const data = await getGig(id, controller.signal)
 
        if (!data || !data.id) {

          throw new Error('Gig not found.')

        }
 
        if (!controller.signal.aborted) {

          setGig(data)

        }

      } catch {

        if (!controller.signal.aborted) {

          setError('Unable to find or load this gig.')

        }

      } finally {

        if (!controller.signal.aborted) {

          setLoading(false)

        }

      }

    }
 
    void loadGig()
 
    return () => controller.abort()

  }, [id, retry])
 
  return (
<main>
<p>
<Link to="/">← Back to programme</Link>
</p>
 
      {loading && (
<p role="status">Loading gig details...</p>

      )}
 
      {error && (
<>
<p role="alert">{error}</p>
 
          <button

            type="button"

            onClick={() => setRetry(value => value + 1)}
>

            Try again
</button>
</>

      )}
 
      {!loading && gig && (
<article className="gig-card">
<h2>{gig.artist || 'Unknown artist'}</h2>
 
          {gig.image && (
<img

              src={gig.image}

              alt={gig.artist || 'Festival artist'}

              onError={event => {

                event.currentTarget.hidden = true

              }}

            />

          )}
 
          <p>Date: {gig.day || 'Not available'}</p>
<p>Time: {gig.start || 'Not available'}</p>
<p>Stage: {gig.stage || 'Not available'}</p>
<p>Genre: {gig.genre || 'Not available'}</p>
<p>

            Duration: {gig.length_min ?? 'Unknown'} minutes
</p>
 
          <h3>Band members</h3>
 
          {gig.members?.length > 0 ? (
<ul>

              {gig.members.map((member, index) => (
<li key={index}>{member}</li>

              ))}
</ul>

          ) : (
<p>No member information available.</p>

          )}
</article>

      )}
</main>

  )

}
 
export default GigDetails
 