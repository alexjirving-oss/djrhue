import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Hero } from '../components/Hero'
import { motionTransition, viewportOnce } from '../lib/motion'
import './HomePage.css'

const MIXCLOUD = 'https://www.mixcloud.com/DJRHUE/'

const credits = [
  { name: "St Paul's Carnival", detail: 'Bristol' },
  { name: 'SWU.FM', detail: 'Guest DJ · radio sessions', href: MIXCLOUD },
  { name: 'Rinse FM', detail: 'Guest mix · radio session', href: MIXCLOUD },
  { name: 'Laid Blak Radio', detail: 'Featured artist' },
  { name: 'Club 77', detail: 'Malta' },
  { name: 'Surfside', detail: 'Malta' },
  { name: 'Qube', detail: 'Malta' },
  { name: 'Manoel Island', detail: 'Malta sessions' },
  { name: 'UK clubs & festivals', detail: 'Live sets' },
]

const collaborators = [
  {
    name: 'DJ Bunjy',
    detail: 'Festival & carnival stages',
    image: '/photos/perf-bunjy.jpg',
    alt: 'DJ RHUE outdoor festival set with DJ Bunjy',
  },
  {
    name: 'Enzo',
    detail: 'Live Bristol club nights',
    image: '/photos/perf-enzo.jpg',
    alt: 'DJ RHUE with Enzo at a live Bristol club event',
  },
  {
    name: 'Live percussion',
    detail: 'Surfside · Malta',
    image: '/photos/perf-surfside.jpg',
    alt: 'DJ RHUE at Surfside Malta with live percussion',
  },
]

const maltaStages = [
  {
    name: 'Club 77',
    image: '/photos/perf-club77.jpg',
    alt: 'DJ RHUE performing at Club 77 Malta',
  },
  {
    name: 'Surfside',
    image: '/photos/perf-surfside.jpg',
    alt: 'DJ RHUE at Surfside Malta with live percussion',
  },
  {
    name: 'Qube',
    image: '/photos/perf-qube.jpg',
    alt: 'DJ RHUE at Qube Malta',
  },
  {
    name: 'Manoel Island',
    image: '/photos/perf-manoel.jpg',
    alt: 'DJ RHUE performing at Manoel Island Malta',
  },
]

const destinations = [
  {
    to: '/listen',
    slug: 'listen',
    eyebrow: 'Audio',
    label: 'Listen',
    copy: 'Mixes by genre',
    image: '/photos/perf-cdj.jpg',
  },
  {
    to: '/gallery',
    slug: 'gallery',
    eyebrow: 'Media',
    label: 'Gallery',
    copy: 'Live and press photography',
    image: '/photos/perf-club.jpg',
  },
  {
    to: '/services',
    slug: 'services',
    eyebrow: 'Bookings',
    label: 'Services',
    copy: 'Clubs, weddings and events',
    image: '/photos/setup-outdoor-dusk.jpg',
  },
  {
    to: '/about',
    slug: 'about',
    eyebrow: 'Profile',
    label: 'About',
    copy: 'Biography and experience',
    image: '/photos/press-side-shot.jpg',
  },
  {
    to: '/rates',
    slug: 'rates',
    eyebrow: 'Fees',
    label: 'Rates',
    copy: '2026 performance rates',
  },
  {
    to: '/room',
    slug: 'room',
    eyebrow: 'Guides',
    label: 'The Room',
    copy: 'Tips, FAQs and booking prep',
  },
  {
    to: '/book',
    slug: 'book',
    eyebrow: 'Enquiry',
    label: 'Book DJ RHUE',
    copy: 'Request a booking',
    image: '/photos/hero-black-gold.jpg',
  },
]

export function HomePage() {
  const [collabIndex, setCollabIndex] = useState(0)
  const activeCollab = collaborators[collabIndex]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCollabIndex((current) => (current + 1) % collaborators.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [])

  const goCollab = (direction: -1 | 1) => {
    setCollabIndex((current) => {
      const next = current + direction
      if (next < 0) return collaborators.length - 1
      if (next >= collaborators.length) return 0
      return next
    })
  }

  return (
    <main>
      <Hero />

      <div className="home-post-hero">
        <section className="home-collab" aria-labelledby="home-collab-title">
          <div className="container">
            <motion.header
              className="home-collab__header"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.25)}
              transition={motionTransition({ duration: 0.7 })}
            >
              <p className="home-kicker">
                <span>01</span> Collaborations
              </p>
              <div>
                <h2 id="home-collab-title">
                  Artist
                  <span>collaborations.</span>
                </h2>
                <p>
                  Shared stages and live collaborations — including festival sets,
                  club nights and percussion performances.
                </p>
              </div>
            </motion.header>

            <motion.div
              className="home-collab__carousel"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.15)}
              transition={motionTransition({ duration: 0.65 })}
            >
              <div className="home-collab__stage" aria-live="polite">
                {collaborators.map((person, index) => (
                  <figure
                    key={person.name}
                    className={`home-collab__slide${index === collabIndex ? ' is-active' : ''}`}
                    aria-hidden={index !== collabIndex}
                  >
                    <img
                      src={person.image}
                      alt={person.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                    <figcaption>
                      <strong>{person.name}</strong>
                      <span>{person.detail}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="home-collab__controls">
                <button
                  type="button"
                  className="home-collab__nav"
                  onClick={() => goCollab(-1)}
                  aria-label="Previous collaboration"
                >
                  ←
                </button>
                <div className="home-collab__dots" role="tablist" aria-label="Collaboration slides">
                  {collaborators.map((person, index) => (
                    <button
                      key={person.name}
                      type="button"
                      role="tab"
                      aria-selected={index === collabIndex}
                      aria-label={`${person.name} slide`}
                      className={`home-collab__dot${index === collabIndex ? ' is-active' : ''}`}
                      onClick={() => setCollabIndex(index)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="home-collab__nav"
                  onClick={() => goCollab(1)}
                  aria-label="Next collaboration"
                >
                  →
                </button>
              </div>

              <p className="home-collab__status">
                {String(collabIndex + 1).padStart(2, '0')} /{' '}
                {String(collaborators.length).padStart(2, '0')} · {activeCollab.name}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="home-proof" id="proof" aria-labelledby="home-proof-title">
          <div className="container">
            <motion.header
              className="home-proof__header"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.25)}
              transition={motionTransition({ duration: 0.7 })}
            >
              <div>
                <p className="home-kicker">
                  <span>02</span> On record
                </p>
                <h2 id="home-proof-title">
                  Bristol
                  <span>to Malta.</span>
                </h2>
              </div>
              <p className="home-proof__intro">
                Selected credits across carnival, radio, clubs and international
                bookings in the UK and Malta.
              </p>
            </motion.header>
          </div>

          <div className="home-marquee" aria-hidden="true">
            <div className="home-marquee__track">
              {[0, 1].map((group) => (
                <div className="home-marquee__group" key={group}>
                  {credits.map((credit) => (
                    <span key={`${group}-${credit.name}`}>
                      {credit.name}
                      <i>✦</i>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="container home-proof__layout">
            <motion.figure
              className="home-proof__feature"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.15)}
              transition={motionTransition({ duration: 0.7 })}
            >
              <div className="home-proof__image">
                <img
                  src="/photos/perf-trinidad.jpg"
                  alt="DJ RHUE performing at St Paul's Carnival in Bristol"
                  loading="lazy"
                />
                <span className="home-proof__image-word" aria-hidden="true">
                  Carnival
                </span>
              </div>
              <figcaption>
                <span>Live / Bristol</span>
                <strong>St Paul&apos;s Carnival</strong>
              </figcaption>
            </motion.figure>

            <motion.div
              className="home-proof__ledger"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.15)}
              transition={motionTransition({ duration: 0.65, delay: 0.08 })}
            >
              <div className="home-proof__ledger-head">
                <p>Selected credits</p>
                <span>{String(credits.length).padStart(2, '0')} entries</span>
              </div>
              <ol>
                {credits.map((credit, index) => {
                  const content = (
                    <>
                      <span className="home-proof__number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="home-proof__credit">
                        <strong>{credit.name}</strong>
                        <small>{credit.detail}</small>
                      </span>
                      {credit.href ? (
                        <span className="home-proof__outbound" aria-hidden="true">
                          ↗
                        </span>
                      ) : null}
                    </>
                  )

                  return (
                    <li key={credit.name}>
                      {credit.href ? (
                        <a href={credit.href} target="_blank" rel="noopener noreferrer">
                          {content}
                        </a>
                      ) : (
                        <div>{content}</div>
                      )}
                    </li>
                  )
                })}
              </ol>
            </motion.div>
          </div>
        </section>

        <section className="home-malta" aria-labelledby="home-malta-title">
          <div className="container">
            <motion.header
              className="home-malta__header"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.2)}
              transition={motionTransition({ duration: 0.7 })}
            >
              <p className="home-kicker">
                <span>03</span> International
              </p>
              <div>
                <h2 id="home-malta-title">
                  Malta
                  <span>nights.</span>
                </h2>
                <p>
                  International appearances at Club 77, Surfside, Qube and Manoel
                  Island.
                </p>
              </div>
            </motion.header>

            <div className="home-malta__grid">
              {maltaStages.map((stage, index) => (
                <motion.figure
                  key={stage.name}
                  className={`home-malta__shot${index === 0 ? ' home-malta__shot--lead' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce(0.12)}
                  transition={motionTransition({ duration: 0.6, delay: index * 0.06 })}
                >
                  <img src={stage.image} alt={stage.alt} loading="lazy" />
                  <figcaption>{stage.name}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="home-explore" aria-labelledby="home-explore-title">
          <div className="container">
            <motion.header
              className="home-explore__header"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.25)}
              transition={motionTransition({ duration: 0.65 })}
            >
              <p className="home-kicker">
                <span>04</span> Explore
              </p>
              <div>
                <h2 id="home-explore-title">Next steps.</h2>
                <p>Browse The Room, listen to mixes, check rates, or send a booking enquiry.</p>
              </div>
            </motion.header>

            <div className="home-bento">
              {destinations.map((destination, index) => (
                <motion.div
                  className={`home-bento__cell home-bento__cell--${destination.slug}`}
                  key={destination.to}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce(0.12)}
                  transition={motionTransition({
                    duration: 0.5,
                    delay: Math.min(index * 0.035, 0.18),
                  })}
                >
                  <Link className="home-bento__link" to={destination.to}>
                    {destination.image ? (
                      <img src={destination.image} alt="" loading="lazy" />
                    ) : null}
                    <span className="home-bento__shade" aria-hidden="true" />
                    <span className="home-bento__arrow" aria-hidden="true">
                      ↗
                    </span>
                    <span className="home-bento__copy">
                      <span>{destination.eyebrow}</span>
                      <strong>{destination.label}</strong>
                      <small>{destination.copy}</small>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-book" aria-labelledby="home-book-title">
          <div className="container home-book__inner">
            <motion.div
              className="home-book__copy"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce(0.2)}
              transition={motionTransition({ duration: 0.65 })}
            >
              <p className="home-kicker">
                <span>05</span> Bookings
              </p>
              <h2 id="home-book-title">
                Book
                <span>DJ RHUE.</span>
              </h2>
              <p>
                Ready to lock a date? Send the event details and we will come
                back with availability, rates and the next steps. Prefer to get
                prepared first? Open The Room for guides and booking tips.
              </p>
              <div className="home-book__actions">
                <Link className="btn btn-primary" to="/book">
                  Book DJ RHUE
                </Link>
                <Link className="btn btn-ghost" to="/room">
                  See The Room
                </Link>
                <Link className="btn btn-ghost" to="/rates">
                  View rates
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  )
}
