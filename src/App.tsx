import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Music, Check } from 'lucide-react'

// Ambient Particles
const EMOJIS = ["💗", "✨", "🦋", "⭐", "🌸", "🤍"]

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

/** Ambient floating hearts / sparkles / butterflies drifting in the background. */
const AmbientParticles = ({ count = 18 }: { count?: number }) => {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        left: rand(0, 100),
        size: rand(10, 24),
        delay: rand(0, 10),
        duration: rand(14, 28),
        drift: rand(-60, 60),
      })),
    [count],
  )

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((p) => (
        <motion.span
          key={p.id}
          className="absolute select-none opacity-60"
          style={{ left: `${p.left}%`, fontSize: p.size, bottom: -40 }}
          animate={{ y: [0, -1200], x: [0, p.drift, 0], rotate: [0, 20, -12, 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  )
}

type Trail = { id: number; x: number; y: number; emoji: string }

/** Cursor leaves tiny floating hearts behind it. */
const HeartCursor = () => {
  const [trail, setTrail] = useState<Trail[]>([])
  const last = useRef(0)
  const id = useRef(0)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      if (now - last.current < 70) return
      last.current = now
      const item: Trail = {
        id: id.current++,
        x: e.clientX,
        y: e.clientY,
        emoji: Math.random() > 0.78 ? "✨" : "💗",
      }
      setTrail((t) => [...t.slice(-14), item])
      window.setTimeout(() => setTrail((t) => t.filter((i) => i.id !== item.id)), 1100)
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
      {trail.map((t) => (
        <motion.span
          key={t.id}
          className="absolute text-sm"
          style={{ left: t.x, top: t.y }}
          initial={{ opacity: 0.9, scale: 0.6, y: 0 }}
          animate={{ opacity: 0, scale: 1.1, y: -38 }}
          transition={{ duration: 1.05, ease: "easeOut" }}
        >
          {t.emoji}
        </motion.span>
      ))}
    </div>
  )
}

/** Tiny twinkling stars layer. */
const StarField = ({ count = 40, className = "" }: { count?: number; className?: string }) => {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: rand(0, 100),
        left: rand(0, 100),
        size: rand(1.5, 3.5),
        delay: rand(0, 4),
      })),
    [count],
  )
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {stars.map((s) => (
        <span
          key={s.id}
          className="twinkle absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

// Section Heading Component
const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
}) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      {eyebrow && (
        <p className="mb-3 text-[0.68rem] tracking-[0.3em] text-purple-400 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent font-serif text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-sm text-purple-700 sm:text-base">{subtitle}</p>}
    </motion.header>
  )
}

// Section Component
const Section = ({
  id,
  children,
  className = "",
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) => {
  return (
    <section id={id} className={`relative z-10 px-5 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  )
}

// Hero Section
const Hero = ({ opened, onOpen }: { opened: boolean; onOpen: () => void }) => {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="relative z-10 mx-auto max-w-2xl"
      >
    

        <h1 className="bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 bg-clip-text text-transparent mt-7 font-serif text-[2.7rem] leading-[1.08] font-semibold sm:text-6xl md:text-7xl">
          Happy Girlfriend's Day ❤️
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-[0.98rem] leading-relaxed text-purple-700 sm:text-lg">
          Maybe we're still figuring out what we are...
          <br />
          But today isn't about labels.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[0.98rem] leading-relaxed text-gray-800 sm:text-lg">
          It's just about appreciating someone who somehow became one of my favorite people.
        </p>

        {!opened && (
          <motion.button
            onClick={onOpen}
            whileHover={{ scale: 1.045, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="bg-white/80 backdrop-blur-md border border-white/90 shadow-sm mt-10 cursor-pointer rounded-full px-8 py-4 font-medium text-purple-700 transition-colors hover:bg-purple-50"
          >
            💌 Open 
          </motion.button>
        )}

        {opened && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 text-sm text-purple-600"
          >
            scroll slowly ↓
          </motion.p>
        )}
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute top-24 left-6 text-3xl opacity-70 sm:left-20 sm:text-5xl"
        animate={{ rotate: [0, 8, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      >
        🦋
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute right-7 bottom-28 text-3xl opacity-70 sm:right-24 sm:text-5xl"
        animate={{ rotate: [0, -10, 6, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
      >
        🌸
      </motion.div>
    </section>
  )
}

// Section 1: Things I Adore About You
const SectionOne = () => {
  const adoreItems = [
    "Your smile can literally fix my mood.",
    "You make ordinary conversations feel special.",
    "You're effortlessly beautiful.",
    "You're kind in ways people don't always notice.",
    "You somehow make bad days feel lighter.",
    "You're cute without even trying.",
    "You have the prettiest laugh.",
    "You're genuinely one of my favorite notifications.",
    "You deserve way more credit than you give yourself.",
    "Being around you just feels easy."
  ]

  return (
    <section id="section-one" className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            Things I Adore About You
          </h2>
          <p className="text-purple-700 text-sm">A short list. Definitely not the complete one.</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {adoreItems.map((text, i) => (
            <motion.article
              key={text}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotate: i % 2 ? 0.8 : -0.8 }}
              className="bg-white/70 backdrop-blur-md border border-white/80 group relative overflow-hidden rounded-3xl p-6 shadow-[0_12px_30px_rgba(255,190,210,0.4)] hover:shadow-[0_15px_35px_rgba(255,180,210,0.5)] transition-all"
            >
              <span
                className="absolute -top-8 -right-6 text-6xl opacity-10 transition-opacity group-hover:opacity-25"
              >
                ✨
              </span>
              <span className="text-lg">✨</span>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-gray-800">{text}</p>
              <motion.span
                className="pointer-events-none absolute right-5 bottom-4 text-sm opacity-0 group-hover:opacity-90"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                💗
              </motion.span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 2: Songs That Remind Me Of You (3D Flip Cards)
const SectionTwo = () => {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())
  const [shuffleIndex, setShuffleIndex] = useState<number | null>(null)

  const songs = [
    { title: "Golden Hour", artist: "JVKE", lyric: "“You are the light.”", message: "You somehow make ordinary days feel brighter.", tint: "#FFD1DC", rotate: -2.5 },
    { title: "Yellow", artist: "Coldplay", lyric: "“Look at the stars.”", message: "I don't know why... this song just feels like you.", tint: "#FFF4E6", rotate: 1.8 },
    { title: "Until I Found You", artist: "Stephen Sanchez", lyric: "“'Til I found you.”", message: "I'm really glad our paths crossed.", tint: "#E6E6FA", rotate: -1.2 },
    { title: "Daylight", artist: "David Kushner", lyric: "“Step into the daylight...”", message: "You make life feel a little softer.", tint: "#E0F7FA", rotate: 2.4 },
    { title: "Perfect", artist: "Ed Sheeran", lyric: "“I found a love...”", message: "Maybe we're still figuring everything out... but I know meeting you wasn't random.", tint: "#FFF8E7", rotate: -2 }
  ]

  const shuffleTints = ["#FFD1DC", "#E6E6FA", "#FFF4E6", "#E0F7FA", "#FFF8E7"]

  const toggleFlip = (index: number) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  const shuffle = () => {
    let next = Math.floor(Math.random() * songs.length)
    if (shuffleIndex !== null && songs.length > 1) {
      while (next === shuffleIndex) next = Math.floor(Math.random() * songs.length)
    }
    setShuffleIndex(next)
    setFlippedCards(new Set())
  }

  const current = shuffleIndex === null ? null : songs[shuffleIndex]

  return (
    <section id="section-two" className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            Songs That Accidentally Remind Me Of You
          </h2>
          <p className="text-purple-700 text-sm">Not a playlist. More like a collection of small coincidences.</p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {songs.map((song, index) => (
            <motion.button
              key={index}
              type="button"
              onClick={() => toggleFlip(index)}
              initial={{ opacity: 0, y: 34, rotate: song.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: song.rotate }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
              className="relative h-64 w-full cursor-pointer text-left"
              style={{ perspective: '1200px' }}
            >
              <motion.div
                className="relative h-full w-full"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: flippedCards.has(index) ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 flex flex-col justify-between rounded-[1.4rem] p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.3)]"
                  style={{ background: song.tint, backfaceVisibility: 'hidden' }}
                >
                  <div className="flex items-center justify-between text-gray-700/70">
                    <Music className="w-6 h-6 animate-[spin_6s_linear_infinite]" />
                    <span className="text-[0.6rem] tracking-[0.25em] uppercase">tap to flip</span>
                  </div>
                  <div>
                    <p className="font-serif text-2xl leading-tight text-gray-800">🎵 {song.title}</p>
                    <p className="mt-1 text-sm text-gray-600">{song.artist}</p>
                  </div>
                  <div className="h-2 w-16 rounded-full bg-gray-300/30" />
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 flex flex-col justify-center gap-4 rounded-[1.4rem] bg-white/90 p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.3)]"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderTop: `6px solid ${song.tint}` }}
                >
                  <p className="font-serif text-lg leading-snug text-gray-800 italic">{song.lyric}</p>
                  <p className="text-sm leading-relaxed text-gray-600">{song.message}</p>
                  <Music className="w-4 h-4 text-purple-500" />
                </div>
              </motion.div>
            </motion.button>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center">
          <motion.button
            onClick={shuffle}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/80 backdrop-blur-md border border-white/90 shadow-sm cursor-pointer rounded-full px-7 py-3.5 font-medium text-purple-700"
          >
            🎵 Shuffle 
          </motion.button>

          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={`${shuffleIndex}-${current.title}`}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-8 w-full max-w-lg overflow-hidden rounded-[1.6rem] p-7 text-center shadow-[0_24px_50px_-30px_rgba(0,0,0,0.3)]"
                style={{ background: shuffleTints[shuffleIndex! % shuffleTints.length] }}
              >
                {["♪", "♫", "♩", "♬"].map((note, i) => (
                  <motion.span
                    key={note}
                    className="absolute text-gray-700/40"
                    style={{ left: `${12 + i * 24}%`, bottom: 8, fontSize: 16 + i * 3 }}
                    animate={{ y: [0, -90], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.6, delay: i * 0.3, repeat: Infinity }}
                  >
                    {note}
                  </motion.span>
                ))}
                <p className="font-serif text-2xl text-gray-800">🎵 {current.title}</p>
                <p className="mt-1 text-xs tracking-[0.2em] text-gray-600 uppercase">{current.artist}</p>
                <p className="mt-5 font-serif text-lg text-gray-800 italic">{current.lyric}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">{current.message}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

// Section 3: Tiny Things I'll Always Remember
const SectionThree = () => {
  const memories = [
    { icon: "❤️", text: "Waiting for your reply without admitting it." },
    { icon: "❤️", text: "The random conversations that somehow lasted hours." },
    { icon: "❤️", text: "The way you make simple moments memorable." },
    { icon: "❤️", text: "Every unexpected compliment from you." },
    { icon: "❤️", text: "Those tiny moments that probably meant more to me than you realized." }
  ]

  return (
    <section id="section-three" className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            Tiny Things I'll Always Remember
          </h2>
          <p className="text-purple-700 text-sm">Nothing dramatic. Just the small stuff that stuck.</p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {memories.map((m, i) => (
            <motion.div
              key={m.text}
              initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.65, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className={`bg-white/70 backdrop-blur-md border border-white/80 flex items-start gap-4 rounded-3xl p-6 shadow-[0_12px_30px_rgba(255,190,210,0.4)] ${
                i === memories.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <span className="text-2xl">{m.icon}</span>
              <p className="text-[0.97rem] leading-relaxed text-gray-800">{m.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 4: If I Could...
const SectionFour = () => {
  const wishes = [
    "I'd remind you every day how beautiful you are.",
    "I'd steal you for random coffee dates.",
    "I'd celebrate every little win with you.",
    "I'd always make time to listen.",
    "I'd make sure you never questioned your worth.",
    "I'd protect your smile."
  ]

  return (
    <section id="section-four" className="min-h-screen py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            If I Could...
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-2xl pl-8 sm:pl-12">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ originY: 0 }}
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-purple-500/70 via-pink-400 to-transparent sm:left-4"
          />
          {wishes.map((w, i) => (
            <motion.div
              key={w}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative mb-5 last:mb-0"
            >
              <span className="absolute top-6 -left-[1.55rem] size-3 rounded-full bg-purple-500 shadow-[0_0_0_5px_rgba(168,85,247,0.3)] sm:-left-[2.05rem]" />
              <div className="bg-white/70 backdrop-blur-md border border-white/80 rounded-2xl px-6 py-5 shadow-[0_12px_30px_rgba(255,190,210,0.4)]">
                <p className="text-[0.97rem] leading-relaxed text-gray-800">{w}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 5: Reasons You're Amazing (Progress Bars)
const SectionFive = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  const stats = [
    { value: 100, label: "Beautiful", emoji: "🫶🏻" },
    { value: 100, label: "Kind", emoji: "💕" },
    { value: 100, label: "Funny", emoji: "😑" },
    { value: 100, label: "Chaotic (in the best way)", emoji: "😝" },
    { value: 100, label: "My Favorite Notification", emoji: "😁" },
    { value: null, label: "DIVA", emoji: "🛐", display: "∞/10" }
  ]

  const Counter = ({ target, active }: { target: number; active: boolean }) => {
    const [n, setN] = useState(0)
    useEffect(() => {
      if (!active) return
      let frame = 0
      const total = 48
      const id = setInterval(() => {
        frame += 1
        const eased = 1 - Math.pow(1 - frame / total, 3)
        setN(Math.round(target * eased))
        if (frame >= total) clearInterval(id)
      }, 18)
      return () => clearInterval(id)
    }, [active, target])
    return <>{n}%</>
  }

  return (
    <section id="section-five" className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            Reasons You're Amazing
          </h2>
          <p className="text-purple-700 text-sm">Verified statistics. Trust me.</p>
        </motion.div>

        <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white/70 backdrop-blur-md border border-white/80 rounded-3xl p-7 text-center shadow-[0_12px_30px_rgba(255,190,210,0.4)]"
            >
              <div className="text-2xl">{s.emoji}</div>
              <p className="bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent mt-2 font-serif text-4xl font-semibold sm:text-5xl">
                {s.display ?? <Counter target={s.value!} active={inView} />}
              </p>
              <p className="mt-2 text-sm text-gray-600">{s.label}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-purple-100">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.07, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Section 6: Random Compliment Generator
const SectionSix = () => {
  const [line, setLine] = useState("You have the prettiest smile.")
  const [seed, setSeed] = useState(0)
  const [text, setText] = useState("")
  const [done, setDone] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const compliments = [
    "You have the prettiest smile.",
    "You make people feel comfortable.",
    "You're effortlessly attractive.",
    "You're genuinely unforgettable.",
    "You deserve flowers just because.",
    "You're prettier than every Pinterest board.",
    "You somehow make everything feel calmer.",
    "Your energy makes rooms softer.",
    "You're the good kind of distraction.",
    "You'd win at being yourself, every time.",
    "Talking to you never feels like effort.",
    "You have main-character warmth.",
    "You're proof that kind people still exist.",
    "Your laugh should honestly be archived.",
    "You make small talk feel like something."
  ]

  // Typewriter effect
  useEffect(() => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    
    // Reset state immediately
    setText("")
    setDone(false)
    
    let index = 0
    let isCancelled = false
    
    const typeNextChar = () => {
      if (isCancelled) return
      
      if (index < line.length) {
        setText(line.substring(0, index + 1))
        index++
        timeoutRef.current = setTimeout(typeNextChar, 34)
      } else {
        setDone(true)
      }
    }
    
    // Start typing after a small delay
    timeoutRef.current = setTimeout(typeNextChar, 50)
    
    // Cleanup function
    return () => {
      isCancelled = true
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [line, seed])

  const next = () => {
    let candidate = line
    while (candidate === line) {
      candidate = compliments[Math.floor(Math.random() * compliments.length)]
    }
    setLine(candidate)
    setSeed((s) => s + 1)
  }

  return (
    <section id="section-six" className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            Random Compliment Generator
          </h2>
          <p className="text-purple-700 text-sm">Infinite supply. Genuinely.</p>
        </motion.div>

        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <motion.div
            key={seed}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white/70 backdrop-blur-md border border-white/80 flex min-h-[9rem] w-full items-center justify-center rounded-[1.75rem] px-7 py-9 text-center shadow-[0_12px_30px_rgba(255,190,210,0.4)]"
          >
            <p className="font-serif text-xl leading-snug text-gray-800 sm:text-2xl">
              {text}
              <span className={`ml-0.5 inline-block ${done ? "animate-pulse" : ""}`}>|</span>
            </p>
          </motion.div>

          <motion.button
            onClick={next}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/80 backdrop-blur-md border border-white/90 shadow-sm mt-7 cursor-pointer rounded-full px-8 py-3.5 font-medium text-purple-700"
          >
            ✨ Another One
          </motion.button>
        </div>
      </div>
    </section>
  )
}

// Section 7: Mini Quiz
const SectionSeven = () => {
  const [picked, setPicked] = useState<Record<number, number>>({})

  const quiz = [
    { q: "Who's the cutest?", options: ["Lana Del Rey", "Erum"], answer: 1 },
    { q: "Who's my favorite notification?", options: ["Instagram", "Erum"], answer: 1 },
    { q: "Who's effortlessly pretty?", options: ["Someone else", "Erum"], answer: 1 }
  ]

  const choose = (qi: number, oi: number) => {
    setPicked((p) => ({ ...p, [qi]: oi }))
  }

  const allRight = quiz.every((q, i) => picked[i] === q.answer)

  return (
    <section id="section-seven" className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            Mini Quiz
          </h2>
          <p className="text-purple-700 text-sm">There are no wrong answers. There is one right one.</p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
          {quiz.map((item, qi) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: qi * 0.08 }}
              className="bg-white/70 backdrop-blur-md border border-white/80 rounded-3xl p-6 shadow-[0_12px_30px_rgba(255,190,210,0.4)]"
            >
              <p className="font-serif text-lg text-gray-800">{item.q}</p>
              <div className="mt-5 space-y-2.5">
                {item.options.map((opt, oi) => {
                  const isPicked = picked[qi] === oi
                  const correct = oi === item.answer
                  return (
                    <motion.button
                      key={opt}
                      onClick={() => choose(qi, oi)}
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.97 }}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                        isPicked && correct
                          ? "border-purple-500/60 bg-purple-500/15 text-gray-800"
                          : isPicked
                            ? "border-gray-300 bg-gray-200/70 text-gray-600"
                            : "border-gray-200/70 bg-white/50 text-gray-700/80 hover:bg-white/80"
                      }`}
                    >
                      <span
                        className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                          isPicked && correct ? "border-purple-500 bg-purple-500/80" : "border-gray-300"
                        }`}
                      >
                        {isPicked && correct && <Check className="size-3 text-white" />}
                      </span>
                      {opt}
                    </motion.button>
                  )
                })}
              </div>
              {picked[qi] !== undefined && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-xs text-gray-500"
                >
                  {picked[qi] === item.answer ? "Correct. Obviously. 💗" : "Nope. Try again 👀"}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>

        {allRight && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 text-center font-serif text-xl text-gray-800"
          >
            Perfect score. The quiz was rigged in your favour. 🤍
          </motion.p>
        )}
      </div>
    </section>
  )
}

// Section 8: Handwritten Letter
const SectionEight = () => {
  const lines = [
    "Hey Sunshine,",
  "Happy Girlfriend's Day. 🤍",
  "Yeah... I know.",
  "We're not exactly boyfriend and girlfriend.",
  "We're somewhere between 'just friends' and 'whatever this is.'",
  "And honestly?",
  "I'm okay with not having all the answers.",
  "I just know that somewhere along the way...",
  "You became someone I genuinely look forward to talking to.",
  "The notification I secretly hope pops up.",
  "The person I randomly want to tell everything to.",
  "You somehow make ordinary days feel a little less ordinary.",
  "Your smile? Dangerous.",
  "Your laugh? Lethal.",
  "Your personality? Probably my favorite part.",
  "You make comfort look effortless.",
  "This isn't me trying to define us.",
  "It's not a confession either.",
  "It's simply me appreciating someone who's become really important to me.",
  "Thank you for every conversation.",
  "Thank you for every laugh.",
  "Thank you for being unapologetically you.",
  "Maybe one day we'll have a label.",
  "Maybe we won't.",
  "But I'm genuinely glad our paths crossed.",
  "I hope life always gives you reasons to smile.",
  "And selfishly...",
  "I hope I get to be one of them.",
  ]

  return (
    <section id="section-eight" className="min-h-screen py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif font-normal text-5xl mt-4 mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            A Note For You
          </h2>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 40, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-2xl rounded-[1.5rem] px-7 py-12 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.3)] sm:px-14"
          style={{
            background: "repeating-linear-gradient(180deg, #FAF9F6 0 31px, #E8E4DD 31px 32px)"
          }}
        >
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-8 w-px bg-gray-300/50 sm:left-10"
          />
          <span aria-hidden className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl">
            💌
          </span>

          {lines.map((line, i) => (
            <motion.p
              key={line + i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.07, 1.2) }}
              className={`font-serif text-[1.45rem] leading-[2rem] text-gray-800 sm:text-2xl ${
                i === 0 ? "mb-4" : "mb-3"
              }`}
            >
              {line}
            </motion.p>
          ))}

          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="mt-6 text-3xl"
          >
            ❤️
          </motion.p>
        </motion.article>
      </div>
    </section>
  )
}

// Footer/Ending Section
const Footer = () => {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-120px" })
  const [start, setStart] = useState(false)
  const [text, setText] = useState("")
  const [done, setDone] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const [clicks, setClicks] = useState(0)
  const [secret, setSecret] = useState(false)

  // Typewriter effect
  useEffect(() => {
    if (!start) return
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    
    setText("")
    setDone(false)
    
    const message = "I hope this made you smile :)"
    let index = 0
    let isCancelled = false
    
    const typeNextChar = () => {
      if (isCancelled) return
      
      if (index < message.length) {
        setText(message.substring(0, index + 1))
        index++
        timeoutRef.current = setTimeout(typeNextChar, 55)
      } else {
        setDone(true)
      }
    }
    
    timeoutRef.current = setTimeout(typeNextChar, 500)
    
    return () => {
      isCancelled = true
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [start])

  useEffect(() => {
    if (inView) setStart(true)
  }, [inView])

  const tapFooter = () => {
    const next = clicks + 1
    setClicks(next)
    if (next >= 5 && !secret) {
      setSecret(true)
    }
  }

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
      className="relative z-10 overflow-hidden px-5 pt-28 pb-16"
      style={{ background: 'linear-gradient(to bottom, #1a1a2e 0%, #16213e 100%)' }}
    >
      <StarField count={60} className="opacity-50" />

      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute select-none opacity-70"
          style={{ left: `${4 + i * 7}%`, bottom: -30, fontSize: 12 + (i % 4) * 5 }}
          animate={{ y: [0, -560], opacity: [0, 0.9, 0] }}
          transition={{ duration: 9 + (i % 5), delay: i * 0.6, repeat: Infinity, ease: "linear" }}
        >
          {i % 4 === 0 ? "🤍" : "💗"}
        </motion.span>
      ))}

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.span
          className="text-4xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          🌙
        </motion.span>

        <p className="mt-8 min-h-[2.5rem] font-serif text-2xl text-white sm:text-3xl">
          {text}
          <span className={`ml-0.5 ${done ? "animate-pulse" : ""}`}>|</span>
        </p>

        <button
          onClick={tapFooter}
          className="bg-white/10 backdrop-blur-md border border-white/20 mt-16 cursor-pointer rounded-full px-6 py-3 text-sm text-white/80 transition-colors hover:text-white"
        >
         I LOVE YOU SO MUCH BABY
        </button>

        <AnimatePresence>
          {secret && (
            <motion.p
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/10 backdrop-blur-md border border-white/20 mt-6 max-w-sm rounded-2xl px-6 py-5 font-serif text-2xl leading-snug text-white"
            >
              Okay... maybe I love you a little more than I admit. 🤍
            </motion.p>
          )}
        </AnimatePresence>

        {!secret && clicks > 0 && clicks < 5 && (
          <p className="mt-4 text-xs tracking-[0.2em] text-white/40 uppercase">
            {5 - clicks} more {5 - clicks === 1 ? "tap" : "taps"}...
          </p>
        )}
      </div>
    </motion.section>
  )
}

// Main App
function App() {
  const [opened, setOpened] = useState(false)

  const handleOpen = () => {
    setOpened(true)
    document.getElementById('section-one')?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [opened])

  return (
    <div className="min-h-screen relative" style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #f3e5f5 50%, #fce4ec 100%)' }}>
      <StarField />
      <AmbientParticles />
      <HeartCursor />
      <Hero opened={opened} onOpen={handleOpen} />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <SectionSeven />
      <SectionEight />
      <Footer />
    </div>
  )
}

export default App
