import { useEffect, useRef, useState } from 'react'
import { SPECIES, MAX_STATE, INITIAL_STATE } from '../data/events'
import styles from './SpeciesBar.module.css'

/**
 * Top bar showing live counters + progress bars for all 4 metrics.
 *
 * @param {{ state: object, deltas: object|null }} props
 */
export default function SpeciesBar({ state, deltas }) {
  return (
    <div className={styles.grid}>
      {SPECIES.map(sp => (
        <SpeciesCard key={sp.key} species={sp} value={state[sp.key]} delta={deltas?.[sp.key] ?? null} />
      ))}
    </div>
  )
}

function SpeciesCard({ species, value, delta }) {
  const { key, emoji, name, unit = '' } = species
  const max = MAX_STATE[key]
  const pct = (value / max) * 100
  const isDanger = pct < (key === 'foret' ? 40 : 30)

  // Flash animation on count when delta arrives
  const [flashClass, setFlashClass] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    if (delta === null || delta === 0) return
    clearTimeout(timerRef.current)
    setFlashClass(delta > 0 ? 'flash-up' : 'flash-down')
    timerRef.current = setTimeout(() => setFlashClass(''), 700)
    return () => clearTimeout(timerRef.current)
  }, [delta])

  // Delta badge auto-hide
  const [showDelta, setShowDelta] = useState(false)
  const deltaTimerRef = useRef(null)

  useEffect(() => {
    if (delta === null) { setShowDelta(false); return }
    setShowDelta(true)
    clearTimeout(deltaTimerRef.current)
    deltaTimerRef.current = setTimeout(() => setShowDelta(false), 3200)
    return () => clearTimeout(deltaTimerRef.current)
  }, [delta])

  const deltaLabel = delta !== null
    ? delta === 0 ? '=' : `${delta > 0 ? '+' : ''}${delta}${unit}`
    : null

  const deltaCls = delta > 0 ? styles.pos : delta < 0 ? styles.neg : styles.zero

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.emoji}>{emoji}</span>
        <span className={`${styles.count} ${flashClass}`}>
          {value}{unit}
        </span>
      </div>

      <div className={styles.name}>{name}</div>

      <div className={styles.track}>
        <div
          className={`${styles.fill} ${key === 'foret' ? styles.forest : ''} ${isDanger ? styles.danger : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {showDelta && deltaLabel && (
        <span className={`${styles.delta} ${deltaCls}`}>{deltaLabel}</span>
      )}
    </div>
  )
}
