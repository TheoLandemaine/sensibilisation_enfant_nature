import { SPECIES } from '../data/events'
import styles from './SidePanel.module.css'

/**
 * Right-side panel: session timeline, consequence reveal, next-week button.
 */
export default function SidePanel({
  currentEventIndex,
  selectedChoice,
  science,
  hasVoted,
  isLastEvent,
  onNext,
}) {
  return (
    <div className={styles.panel}>
      <Timeline current={currentEventIndex} />

      {hasVoted
        ? <ConsequenceCard choice={selectedChoice} science={science} />
        : <Placeholder />
      }

      <button
        className={styles.nextBtn}
        disabled={!hasVoted}
        onClick={onNext}
      >
        {isLastEvent ? '📊 Voir le bilan final' : 'Semaine suivante →'}
      </button>
    </div>
  )
}

// ── Timeline ─────────────────────────────────────────────

function Timeline({ current }) {
  return (
    <div className={styles.timelineCard}>
      <div className={styles.timelineLabel}>📅 Progression des séances</div>
      <div className={styles.dots}>
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className={`${styles.dot} ${i < current ? styles.done : ''} ${i === current ? styles.active : ''}`}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Consequence card ──────────────────────────────────────

const LABELS = {
  jaguars: ['🐆', 'Jaguars'],
  singes:  ['🐒', 'Singes Hurleurs'],
  aras:    ['🦜', 'Aras Rouges'],
  foret:   ['🌲', 'Forêt'],
}

function ConsequenceCard({ choice, science }) {
  return (
    <div className={styles.consCard}>
      <div className={styles.consLabel}>🔬 Ce qu'il s'est passé</div>

      <div className={styles.consGrid}>
        {Object.entries(choice.impacts).map(([key, val]) => {
          const [em, name] = LABELS[key]
          const unit  = key === 'foret' ? '%' : ''
          const sign  = val > 0 ? '+' : ''
          const cls   = val > 0 ? styles.pos : val < 0 ? styles.neg : styles.zero
          return (
            <div key={key} className={styles.consItem}>
              <span className={styles.consEmoji}>{em}</span>
              <div>
                <div className={`${styles.consVal} ${cls}`}>{sign}{val}{unit}</div>
                <div className={styles.consName}>{name}</div>
              </div>
            </div>
          )
        })}

        {/* Consequence description spans full width */}
        <div className={styles.consDesc}>📌 {choice.desc}</div>
      </div>

      <div className={styles.science}>
        <strong>🔬 Le saviez-vous ?</strong>
        {science}
      </div>
    </div>
  )
}

// ── Placeholder (before vote) ─────────────────────────────

function Placeholder() {
  return (
    <div className={styles.placeholder}>
      <span className={styles.phEmoji}>🗳️</span>
      <p className={styles.phTitle}>Débattez en classe !</p>
      <p className={styles.phSub}>
        Lisez l'événement, discutez des options, puis votez ensemble pour voir les conséquences.
      </p>
    </div>
  )
}
