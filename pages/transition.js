// pages/transition.js
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/router'
import Landing from './landing'

export default function Transition() {
  const router = useRouter()
  const [reveal, setReveal] = useState(false)
  const clipRef = useRef(null)

  const handleYes = () => setReveal(true)

  useEffect(() => {
    if (!reveal) return
    const node = clipRef.current
    const onEnd = () => router.push('/landing')
    node.addEventListener('transitionend', onEnd)
    return () => node.removeEventListener('transitionend', onEnd)
  }, [reveal, router])

  return (
    <>
      {/* Hidden landing, clipped */}
      <div ref={clipRef} className={`transition-clip fixed inset-0 ${reveal ? 'reveal' : ''}`}>
        <Landing />
      </div>

      {/* Overlay */}
      <div className="overlay">
        <h2 className="question">Are you 18+?</h2>

        <div className="heart-wrapper">
          <div className={`circle ${reveal ? 'expand' : ''}`} />
          <img
            src="/winged_heart_wink.gif"
            alt="Wink Heart"
            className={`heart ${reveal ? 'hide' : ''}`}
          />
        </div>

        {!reveal && (
          <div className="buttons">
            <button onClick={handleYes} className="btn-circle">
              ✔
            </button>
            <button onClick={() => router.replace('/denied')} className="btn-circle">
              ✖
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
          100% { background-position: 0% 50% }
        }
        .overlay {
          position: fixed;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ff9eb3, #f88c8cff, #dfb4f3ff);
          background-size: 300% 300%;
          animation: gradientShift 5s ease infinite;
        }
        .question {
          font-family: var(--font-paytone), sans-serif;
          color: white;
          font-size: 2.5rem;
          margin-bottom: 2rem;
        }
        .heart-wrapper {
          position: relative;
          width: 12rem;
          height: 12rem;
          margin-bottom: 2.5rem;
        }
        .circle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 13rem;
          height: 13rem;
          background: white;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: all 1.2s ease-in-out;
          z-index: 1;
        }
        .circle.expand {
          width: 3000px;
          height: 3000px;
          transform: translate(-50%, -50%);
        }
        .heart {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 12rem;
          height: 12rem;
          transform: translate(-50%, -50%);
          transition: opacity 0.7s ease;
          z-index: 2;
        }
        .heart.hide {
          opacity: 0;
        }
        .buttons {
          display: flex;
          gap: 2rem;
        }
        .btn-circle {
          width: 4rem;
          height: 4rem;
          background: white;
          color: #ff6f91;
          border: none;
          border-radius: 50%;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
        }
        .btn-circle:hover {
          transform: scale(1.1);
        }
        .transition-clip {
          clip-path: circle(0% at 50% 50%);
          transition: clip-path 1.2s ease-in-out;
          z-index: 0;
        }
        .transition-clip.reveal {
          clip-path: circle(150% at 50% 50%);
        }
      `}</style>
    </>
  )
}