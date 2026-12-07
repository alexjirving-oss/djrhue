import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { motionTransition } from '../lib/motion'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true">
        <img src="/photos/perf-club.jpg" alt="" fetchPriority="high" />
      </div>
      <div className="hero-veil" aria-hidden="true" />

      <div className="hero-content">
        <motion.img
          className="hero-brand"
          src="/brand/logo.png"
          alt="DJ RHUE"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.85, ease: [0.22, 1, 0.36, 1] })}
        />

        <motion.h1
          className="hero-h1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] })}
        >
          <span className="hero-h1-name">DJ RHUE</span>
          <span className="hero-h1-meta">
            Bristol · Malta · Afrobeats · Dancehall · Amapiano · Reggae
          </span>
        </motion.h1>

        <motion.h2
          className="hero-tagline"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] })}
        >
          Caribbean &amp; Urban DJ
          <br />
          for clubs, festivals
          <br />
          and private events.
        </motion.h2>

        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] })}
        >
          Professional bookings across the UK and Malta — including artist
          collaborations, live percussion and radio sessions.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] })}
        >
          <Link className="btn btn-primary" to="/book">
            Book DJ RHUE
          </Link>
          <Link className="btn btn-ghost" to="/listen">
            Listen
          </Link>
          <a className="btn btn-ghost" href="/docs/DJ_RHUE_EPK_2026.1.pdf" target="_blank" rel="noreferrer">
            Download EPK
          </a>
        </motion.div>
      </div>
    </section>
  )
}
