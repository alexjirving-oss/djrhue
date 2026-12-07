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
            src="/photos/press-front-action.jpg"
            alt="DJ RHUE press action shot — Bristol Caribbean and Urban DJ"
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
              alt="DJ RHUE live club performance — weekend photographer set"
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
            Reggae, Hip Hop and R&amp;B, he is known for high-energy
            performances, creative mixing and crowd-reading. His experience
            spans international clubs, festivals, radio, live artist
            performances and percussionist collaborations, delivering memorable
            musical experiences tailored to every audience.
          </p>
          <p className="section-copy about-seo">
            He combines scratching, wordplay, creative transitions, exclusive
            edits and artist drops for high-energy sets. Experience includes St
            Paul&apos;s Carnival, SWU FM radio and international appearances at
            Club 77, Surfside and Qube in Malta, plus performances alongside
            artists and collaborations with live percussionists. Beyond the
            booth, DJ RHUE releases mixtapes, curates genre-focused playlists
            and produces event flyers, promotional videos and social content,
            while developing themed events including his Old School vs New
            School concept.
          </p>
          <div className="about-meta">
            <span>Bristol, United Kingdom</span>
            <span>Malta</span>
          </div>
        </motion.div>
      </div>

      <div className="about-strip" aria-hidden="true">
        <img src="/photos/perf-surfside.jpg" alt="" loading="lazy" />
        <img src="/photos/perf-club77.jpg" alt="" loading="lazy" />
        <img src="/photos/press-side-shot.jpg" alt="" loading="lazy" />
      </div>
    </section>
  )
}
