import { motion } from 'framer-motion'
import { motionTransition, viewportOnce } from '../lib/motion'

const MIXCLOUD = 'https://www.mixcloud.com/DJRHUE/'

const credits = [
  {
    venue: "St Paul's Carnival",
    detail: 'Performer — Bristol',
  },
  {
    venue: 'Artist collaborations',
    detail: 'Shared stages & live performances',
  },
  {
    venue: 'Live percussion',
    detail: 'Collaborations on international sets',
  },
  {
    venue: 'SWU.FM',
    detail: 'Guest DJ & radio sessions',
    href: MIXCLOUD,
  },
  {
    venue: 'Rinse FM',
    detail: 'Guest mix / radio session',
    href: MIXCLOUD,
  },
  {
    venue: 'Laid Blak Radio',
    detail: 'Featured artist',
  },
  {
    venue: 'Club 77 · Malta',
    detail: 'International club appearance',
  },
  {
    venue: 'Surfside · Malta',
    detail: 'International club appearance',
  },
  {
    venue: 'Qube · Malta',
    detail: 'International club appearance',
  },
  {
    venue: 'Manoel Island · Malta',
    detail: 'Filmed DJ sessions / international content',
  },
  {
    venue: 'UK clubs & festivals',
    detail: 'Bristol, London & nationwide',
  },
]

export function Proof() {
  return (
    <section className="section proof" id="proof">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce(0.35)}
          transition={motionTransition({ duration: 0.7 })}
        >
          <p className="eyebrow">Proof</p>
          <h2 className="section-title">Stages & airtime</h2>
          <p className="section-copy">
            DJ RHUE has performed at St Paul&apos;s Carnival in Bristol, played
            with artists and live percussionists, taken guest sessions on
            SWU.FM, Rinse FM and Laid Blak Radio, and hit international rooms in
            Malta including Club 77, Surfside, Qube and Manoel Island. Bookings
            span UK clubs, festivals and private events nationwide.
          </p>
        </motion.div>

        <div className="proof-grid">
          {credits.map((item, i) => {
            const Tag = item.href ? 'a' : 'article'
            const linkProps = item.href
              ? {
                  href: item.href,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }
              : {}

            return (
              <motion.div
                key={item.venue}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce(0.25)}
                transition={motionTransition({ duration: 0.5, delay: i * 0.04 })}
              >
                <Tag className={`proof-badge${item.href ? ' proof-badge--link' : ''}`} {...linkProps}>
                  <strong>{item.venue}</strong>
                  <span>{item.detail}</span>
                </Tag>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="proof-epk"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce(0.3)}
          transition={motionTransition({ duration: 0.6, delay: 0.1 })}
        >
          <div>
            <h3>Press & promoters</h3>
            <p>Full bio, services, highlights and why-book notes in one PDF.</p>
          </div>
          <a
            className="btn btn-primary"
            href="/docs/DJ_RHUE_EPK_2026.1.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download EPK
          </a>
        </motion.div>
      </div>
    </section>
  )
}
