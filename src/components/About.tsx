import { motion } from 'framer-motion'
import { motionTransition, viewportOnce } from '../lib/motion'

export function About() {
  return (
    <section className="section about" id="about">
      <div className="about-stage">
        <motion.div
          className="about-main"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce(0.15)}
          transition={motionTransition({ duration: 0.85, ease: [0.22, 1, 0.36, 1] })}
        >
          <img
            src="/photos/press-side-shot.jpg"
            alt="DJ RHUE press portrait — Bristol Caribbean and Urban DJ"
            loading="lazy"
          />
          <motion.figure
            className="about-float"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce(0.2)}
            transition={motionTransition({ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] })}
          >
            <img
              src="/photos/perf-club.jpg"
              alt="DJ RHUE live club performance"
              loading="lazy"
            />
          </motion.figure>
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce(0.2)}
          transition={motionTransition({ duration: 0.8, ease: [0.22, 1, 0.36, 1] })}
        >
          <p className="eyebrow">About DJ RHUE</p>
          <h2 className="section-title">Built for crowds that came to move</h2>
          <div className="gold-rule" />
          <p className="section-copy">
            DJ RHUE is a Bristol-based Caribbean &amp; Urban DJ performing across
            the UK and Malta. Specialising in Afrobeats, Dancehall, Amapiano,
            Reggae, Hip Hop and R&amp;B — high-energy sets, creative mixing and
            crowd-reading for every room.
          </p>
          <ul className="about-highlights">
            <li>Artist collaborations and live performances</li>
            <li>Live percussion collaborations</li>
            <li>St Paul&apos;s Carnival · SWU.FM · Rinse FM</li>
            <li>Club 77 · Surfside · Qube · Manoel Island</li>
          </ul>
          <p className="section-copy about-seo">
            Scratching, wordplay, exclusive edits and artist drops keep sets
            sharp from warm-up to peak time. Beyond the booth, DJ RHUE releases
            mixtapes, builds promotional content and develops themed nights
            including Old School vs New School.
          </p>
          <div className="about-meta">
            <span>Bristol, United Kingdom</span>
            <span>Malta</span>
          </div>
        </motion.div>
      </div>

      <div className="about-strip" aria-hidden="true">
        <img src="/photos/perf-surfside.jpg" alt="" loading="lazy" />
        <img src="/photos/perf-bunjy.jpg" alt="" loading="lazy" />
        <img src="/photos/perf-enzo.jpg" alt="" loading="lazy" />
      </div>
    </section>
  )
}
