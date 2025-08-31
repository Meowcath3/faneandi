import { useState, useEffect } from 'react'

export default function Landing() {
  // offset for slot-machine reel
  const [offset, setOffset] = useState(0)
  // step for messages
  const [msgStep, setMsgStep] = useState(0)

  useEffect(() => {
    // reel toggle every 4s
    const reelId = setInterval(() => setOffset(o => (o + 1) % 2), 4000)
    // message step every 5s
    const msgId = setInterval(() => setMsgStep(s => (s + 1) % 3), 5000)
    return () => {
      clearInterval(reelId)
      clearInterval(msgId)
    }
  }, [])

  return (
    <div className="landing">
      {/* Clouds */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className={`cloud cloud${i+1}`} />
      ))}

      {/* Header */}
      <header className="header">
        <div className="logo">faneando</div>
        <nav className="nav">
          <button className="nav-btn">About Us</button>
          <button className="nav-btn">Sign In</button>
          <button className="nav-btn">Sign Up</button>
          <button className="nav-btn creator-btn">Become a Creator</button>
        </nav>
      </header>

      {/* Original window with reel */}
      <div className="window-wrapper">
        <div className="window">
          <div className="window-bar">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <main className="hero">
            <h1 className="hero-title">
              Exclusive content only for the real ones 💕
            </h1>
            <p className="hero-sub">
              Text, chat, post and receive the best of love from your community
            </p>
            <div className="slot-container">
              <div
                className="reel"
                style={{ transform: `translateY(-${offset * 250}px)` }}
              >
                <img src="/peach_wink_money.gif" className="reel-img" />
                <img src="/osito.png" className="reel-img" />
                <img src="/peach_wink_money.gif" className="reel-img" />
              </div>
            </div>
            <button className="join-btn">Join Now</button>
          </main>
          <div className="window-footer">
            <span className="envelope">✉️</span>
            <span className="battery">🔋</span>
          </div>
        </div>
        <div className="window-shadow" />
      </div>

      {/* Jam section with phone + messages + features */}
      <section className="jam-section">
        <h2 className="jam-title">Get your love, get your jam</h2>
        <div className="jam-content">
          <div className="phone">
            <div className="phone-top-button" />
            <div className="phone-top-icons">
              <span className="icon-left" />
              <span className="icon-right" />
            </div>
            <div className="phone-screen">
              <div className={`msg msg1 ${msgStep >= 0 ? 'shown' : ''}`}>
                What do you want to know about me? 🙈
              </div>
              <div className={`msg msg2 ${msgStep >= 1 ? 'shown' : ''}`}>
                EVERYTHING 😈
              </div>
              <div className={`msg msg3 ${msgStep >= 2 ? 'shown' : ''}`}>
                Okay! 😏️😏️😏️😏️
              </div>
            </div>
            <div className="phone-home-button" />
          </div>
          <div className="features-panel">
            <h3>Faneando gives you tons of powers</h3>
            <ul>
              <li>Create your wishlist</li>
              <li>Choose payment method: Crypto, Wise, MercadoPago</li>
              <li>Offer subscriptions or one-time tips</li>
              <li>Set custom content tiers</li>
              <li>Communicate directly via chat</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}