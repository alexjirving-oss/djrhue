import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { motionTransition } from '../lib/motion'

export function Hero() {
  const reduceMotion = useReducedMotion()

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
          initial={
            reduceMotion
              ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
              : {
                  opacity: 1,
                  y: -72,
                  scale: 0.24,
                  rotate: -148,
                  transformOrigin: 'left top',
                }
          }
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : motionTransition({
                  duration: 1.15,
                  ease: [0.16, 1, 0.3, 1],
                })
          }
        />

        <motion.h1
          className="hero-h1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] })}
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
          transition={motionTransition({ duration: 0.9, delay: 0.52, ease: [0.22, 1, 0.36, 1] })}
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
          transition={motionTransition({ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] })}
        >
          Professional bookings across the UK and Malta — including artist
          collaborations, live percussion and radio sessions.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={motionTransition({ duration: 0.75, delay: 0.7, ease: [0.22, 1, 0.36, 1] })}
        >
          <Link className="btn btn-primary" to="/room">
            See The Room
          </Link>
          <Link className="btn btn-ghost" to="/book">
            Book DJ RHUE
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
