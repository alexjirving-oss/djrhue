import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { motionTransition, viewportOnce } from '../lib/motion'

type Shot = {
  src: string
  alt: string
  wide?: boolean
  group: 'live' | 'malta' | 'artists' | 'press'
}

const shots: Shot[] = [
  {
    src: '/photos/perf-club.jpg',
    alt: 'DJ RHUE live club performance — professional weekend photographer set',
    group: 'live',
  },
  {
    src: '/photos/perf-cdj.jpg',
    alt: 'DJ RHUE mixing on Pioneer CDJ-3000s at a Bristol club',
    wide: true,
    group: 'live',
  },
  {
    src: '/photos/perf-white-close.jpg',
    alt: 'DJ RHUE close-up mixing a live Afrobeats and Dancehall set',
    group: 'live',
  },
  {
    src: '/photos/perf-four-aces.jpg',
    alt: 'DJ RHUE live performance at Four Aces',
    group: 'live',
  },
  {
    src: '/photos/perf-radio.jpg',
    alt: 'DJ RHUE radio session performance',
    group: 'live',
  },
  {
    src: '/photos/hero-black-gold.jpg',
    alt: 'DJ RHUE at a black-and-gold themed private event',
    wide: true,
    group: 'live',
  },
  {
    src: '/photos/perf-club77.jpg',
    alt: 'DJ RHUE performing at Club 77 Malta',
    group: 'malta',
  },
  {
    src: '/photos/perf-surfside.jpg',
    alt: 'DJ RHUE at Surfside Malta with live percussion',
    wide: true,
    group: 'malta',
  },
  {
    src: '/photos/perf-qube.jpg',
    alt: 'DJ RHUE at Qube Malta',
    group: 'malta',
  },
  {
    src: '/photos/perf-manoel.jpg',
    alt: 'DJ RHUE performing at Manoel Island Malta',
    wide: true,
    group: 'malta',
  },
  {
    src: '/photos/perf-malta.jpg',
    alt: 'DJ RHUE performing at a packed club night in Malta',
    group: 'malta',
  },
  {
    src: '/photos/perf-bunjy.jpg',
    alt: 'DJ RHUE outdoor festival set with DJ Bunjy',
    group: 'artists',
  },
  {
    src: '/photos/perf-enzo.jpg',
    alt: 'DJ RHUE with Enzo at a live Bristol club event',
    group: 'artists',
  },
  {
    src: '/photos/perf-trinidad.jpg',
    alt: "DJ RHUE on the decks at St Paul's Carnival Bristol",
    group: 'artists',
  },
  {
    src: '/photos/press-front-action.jpg',
    alt: 'DJ RHUE press action shot on the decks',
    group: 'press',
  },
  {
    src: '/photos/press-side-shot.jpg',
    alt: 'DJ RHUE side press portrait',
    group: 'press',
  },
  {
    src: '/photos/press-full-body.jpg',
    alt: 'DJ RHUE full-body press portrait',
    group: 'press',
  },
  {
    src: '/photos/press-gun.jpg',
    alt: 'DJ RHUE press portrait',
    group: 'press',
  },
]

const groups: { id: Shot['group']; label: string; copy: string }[] = [
  { id: 'live', label: 'Live', copy: 'Booth heat from clubs, radio and private nights.' },
  { id: 'malta', label: 'Malta', copy: 'International rooms — Club 77, Surfside, Qube, Manoel Island.' },
  { id: 'artists', label: 'With artists', copy: 'Shared stages, carnival sets and live collaborations.' },
  { id: 'press', label: 'Press', copy: 'Portraits and action frames for promoters and press.' },
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const flat = groups.flatMap((group) => shots.filter((shot) => shot.group === group.id))

  const close = useCallback(() => setActive(null), [])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close])

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <motion.div
          className="gallery-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce(0.4)}
          transition={motionTransition({ duration: 0.7 })}
        >
          <div>
            <p className="eyebrow">On Stage</p>
            <h2 className="section-title">Live in the booth</h2>
          </div>
          <p className="section-copy">
            Live nights, Malta stages, artist collaborations and press frames.
            Tap any photo to view full size.
          </p>
        </motion.div>
      </div>

      {groups.map((group) => {
        const groupShots = shots.filter((shot) => shot.group === group.id)
        return (
          <div className="gallery-block" key={group.id}>
            <div className="container gallery-block__head">
              <h3>{group.label}</h3>
              <p>{group.copy}</p>
            </div>
            <div className="gallery-mosaic">
              {groupShots.map((shot) => {
                const globalIndex = flat.findIndex((item) => item.src === shot.src)
                return (
                  <motion.figure
                    key={shot.src}
                    className={shot.wide ? 'wide' : ''}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce(0.15)}
                    transition={motionTransition({ duration: 0.55 })}
                  >
                    <button
                      type="button"
                      className="gallery-trigger"
                      onClick={() => setActive(globalIndex)}
                      aria-label={`View: ${shot.alt}`}
                    >
                      <img src={shot.src} alt={shot.alt} loading="lazy" />
                      <figcaption>{shot.alt}</figcaption>
                    </button>
                  </motion.figure>
                )
              })}
            </div>
          </div>
        )
      })}

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={flat[active].alt}
          onClick={close}
        >
          <button type="button" className="lightbox-close" onClick={close} aria-label="Close">
            ×
          </button>
          <img
            src={flat[active].src}
            alt={flat[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="lightbox-caption">{flat[active].alt}</p>
        </div>
      )}
    </section>
  )
}
