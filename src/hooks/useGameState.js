import { useState, useCallback } from 'react'
import { INITIAL_STATE, MAX_STATE, EVENTS } from '../data/events'

/**
 * Central game-state hook.
 * Keeps all mutable state and business logic out of UI components.
 */
export function useGameState() {
  // ── Screens: 'intro' | 'game' | 'end'
  const [screen, setScreen] = useState('intro')

  // ── Population counters
  const [state, setState] = useState({ ...INITIAL_STATE })

  // ── Which event is active (0-based index into EVENTS)
  const [currentEventIndex, setCurrentEventIndex] = useState(0)

  // ── Has the class voted this round?
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState(null)

  // ── Delta values applied last vote (for badge display)
  const [lastDeltas, setLastDeltas] = useState(null)

  // ─────────────────────────────────────────────────────────

  /** Start a fresh game from the intro screen */
  const startGame = useCallback(() => {
    setState({ ...INITIAL_STATE })
    setCurrentEventIndex(0)
    setSelectedChoiceIndex(null)
    setLastDeltas(null)
    setScreen('game')
  }, [])

  /** Reset everything and go back to intro */
  const restartGame = useCallback(() => {
    setState({ ...INITIAL_STATE })
    setCurrentEventIndex(0)
    setSelectedChoiceIndex(null)
    setLastDeltas(null)
    setScreen('intro')
  }, [])

  /**
   * The class has voted — apply impacts and reveal consequences.
   * @param {number} choiceIndex - 0 | 1 | 2
   */
  const applyChoice = useCallback((choiceIndex) => {
    if (selectedChoiceIndex !== null) return // already voted this round

    const event = EVENTS[currentEventIndex]
    const impacts = event.choices[choiceIndex].impacts

    // Clamp all values between 0 and their maximum
    setState(prev => {
      const next = { ...prev }
      for (const key of Object.keys(impacts)) {
        next[key] = Math.max(0, Math.min(MAX_STATE[key], prev[key] + impacts[key]))
      }
      return next
    })

    setLastDeltas(impacts)
    setSelectedChoiceIndex(choiceIndex)
  }, [currentEventIndex, selectedChoiceIndex])

  /** Advance to next event, or show end screen after event 8 */
  const goToNextEvent = useCallback(() => {
    if (currentEventIndex >= EVENTS.length - 1) {
      setScreen('end')
      return
    }
    setCurrentEventIndex(i => i + 1)
    setSelectedChoiceIndex(null)
    setLastDeltas(null)
  }, [currentEventIndex])

  // ── Derived helpers ─────────────────────────────────────
  const currentEvent     = EVENTS[currentEventIndex]
  const hasVoted         = selectedChoiceIndex !== null
  const selectedChoice   = hasVoted ? currentEvent.choices[selectedChoiceIndex] : null
  const isLastEvent      = currentEventIndex === EVENTS.length - 1

  return {
    // State
    screen,
    state,
    currentEventIndex,
    selectedChoiceIndex,
    lastDeltas,

    // Derived
    currentEvent,
    hasVoted,
    selectedChoice,
    isLastEvent,

    // Actions
    startGame,
    restartGame,
    applyChoice,
    goToNextEvent,
  }
}
