import SpeciesBar from './SpeciesBar'
import EventCard  from './EventCard'
import SidePanel  from './SidePanel'
import styles from './GameScreen.module.css'

/**
 * The main gameplay screen.
 * Receives the full `game` object from useGameState() via App.
 */
export default function GameScreen({ game }) {
  const {
    state,
    currentEventIndex,
    lastDeltas,
    currentEvent,
    hasVoted,
    selectedChoice,
    selectedChoiceIndex,
    isLastEvent,
    applyChoice,
    goToNextEvent,
  } = game

  return (
    <div className={styles.layout}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.logo}>🌿</span>
          <div>
            <div className={styles.title}>Amazonia</div>
            <div className={styles.subtitle}>Sauvons la Forêt</div>
          </div>
        </div>

        <div className={styles.weekPill}>
          <div className={styles.weekLabel}>Séance</div>
          <div className={styles.weekNum}>{currentEventIndex + 1}</div>
          <div className={styles.weekTotal}>sur 8</div>
        </div>
      </header>

      {/* ── Species bar ── */}
      <SpeciesBar state={state} deltas={lastDeltas} />

      {/* ── Main grid ── */}
      <div className={styles.mainGrid}>
        <EventCard
          key={currentEventIndex}        /* remount on event change for animation */
          event={currentEvent}
          selectedIndex={selectedChoiceIndex}
          onChoose={applyChoice}
        />

        <SidePanel
          currentEventIndex={currentEventIndex}
          selectedChoice={selectedChoice}
          science={currentEvent.science}
          hasVoted={hasVoted}
          isLastEvent={isLastEvent}
          onNext={goToNextEvent}
        />
      </div>

    </div>
  )
}
