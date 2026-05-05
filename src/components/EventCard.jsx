import styles from './EventCard.module.css'

/**
 * Left-side panel: event description + 3 vote buttons.
 *
 * @param {{
 *   event: import('../data/events').GameEvent,
 *   selectedIndex: number|null,
 *   onChoose: (index: number) => void
 * }} props
 */
export default function EventCard({ event, selectedIndex, onChoose }) {
  const hasVoted = selectedIndex !== null

  return (
    <div className={styles.card}>
      <span className={styles.tag}>{event.tag}</span>

      <div className={styles.emoji}>{event.emoji}</div>
      <h2 className={styles.title}>{event.title}</h2>
      <p className={styles.desc}>{event.desc}</p>

      <div className={styles.choicesLabel}>
        🗳️ La classe vote — quel est votre choix ?
      </div>

      <div className={styles.choices}>
        {event.choices.map((choice, i) => (
          <button
            key={choice.letter}
            className={`${styles.choice} ${selectedIndex === i ? styles.selected : ''}`}
            disabled={hasVoted}
            onClick={() => onChoose(i)}
          >
            <span className={styles.letter}>{choice.letter}</span>
            <div className={styles.choiceBody}>
              <div className={styles.choiceLabel}>{choice.label}</div>
              <ImpactChips impacts={choice.impacts} />
            </div>
          </button>
        ))}
      </div>

      {!hasVoted && (
        <div className={styles.hint}>
          ⏳ Débattez en classe, puis choisissez ensemble !
        </div>
      )}
    </div>
  )
}

// ── Internal sub-component ────────────────────────────────

const LABELS = {
  jaguars: '🐆 Jaguars',
  singes:  '🐒 Singes',
  aras:    '🦜 Aras',
  foret:   '🌲 Forêt',
}

function ImpactChips({ impacts }) {
  return (
    <div className={styles.chips}>
      {Object.entries(impacts).map(([key, val]) => {
        const unit  = key === 'foret' ? '%' : ''
        const sign  = val > 0 ? '+' : ''
        const cls   = val > 0 ? styles.chipPos : val < 0 ? styles.chipNeg : ''
        return (
          <span key={key} className={`${styles.chip} ${cls}`}>
            {LABELS[key]} {sign}{val}{unit}
          </span>
        )
      })}
    </div>
  )
}
