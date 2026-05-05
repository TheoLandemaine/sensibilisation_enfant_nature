import { INITIAL_STATE, SPECIES } from '../data/events'
import styles from './IntroScreen.module.css'

/**
 * Full-screen intro shown before the game starts.
 * @param {{ onStart: () => void }} props
 */
export default function IntroScreen({ onStart }) {
  return (
    <div className={styles.screen}>
      <div className={styles.logo}>🌿</div>

      <h1 className={styles.title}>Amazonia</h1>
      <p className={styles.sub}>
        La forêt amazonienne est en danger ! Ta classe doit prendre des décisions
        importantes pour protéger les animaux et la forêt. Chaque choix compte !
      </p>

      <div className={styles.chips}>
        {SPECIES.map(sp => (
          <div key={sp.key} className={styles.chip}>
            <span className={styles.chipEmoji}>{sp.emoji}</span>
            <span className={styles.chipVal}>
              {INITIAL_STATE[sp.key]}{sp.unit ?? ''}
            </span>
            <span className={styles.chipLabel}>{sp.name}</span>
          </div>
        ))}
      </div>

      <div className={styles.cta}>
        <button className={styles.startBtn} onClick={onStart}>
          🌱 Commencer l'aventure
        </button>
        <p className={styles.ctaSub}>8 séances · Coopératif · Classe entière</p>
      </div>
    </div>
  )
}
