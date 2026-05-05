import { SPECIES, INITIAL_STATE } from '../data/events'
import styles from './EndScreen.module.css'

/**
 * Final results screen shown after all 8 events.
 * @param {{ state: object, onRestart: () => void }} props
 */
export default function EndScreen({ state, onRestart }) {
  // Compute average score ratio across all 4 metrics
  const avg = SPECIES.reduce((sum, sp) => sum + state[sp.key] / INITIAL_STATE[sp.key], 0) / SPECIES.length

  const { emoji, title, sub, message } = getOutcome(avg)

  return (
    <div className={styles.screen}>
      <div className={styles.emoji}>{emoji}</div>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.sub}>{sub}</p>

      <div className={styles.scores}>
        {SPECIES.map(sp => {
          const val   = state[sp.key]
          const ratio = val / INITIAL_STATE[sp.key]
          const status = ratio >= 1 ? 'ok' : ratio >= 0.6 ? 'mid' : 'bad'
          const label  = ratio >= 1 ? '✅ Protégé' : ratio >= 0.6 ? '⚠️ Fragile' : '❌ En danger'
          return (
            <div key={sp.key} className={styles.scoreCard}>
              <span className={styles.scEmoji}>{sp.emoji}</span>
              <span className={styles.scVal}>{val}{sp.unit ?? ''}</span>
              <span className={styles.scName}>{sp.name}</span>
              <span className={styles.scStart}>Départ : {INITIAL_STATE[sp.key]}{sp.unit ?? ''}</span>
              <span className={`${styles.badge} ${styles[status]}`}>{label}</span>
            </div>
          )
        })}
      </div>

      <div className={styles.messageBox}>
        <div className={styles.messageLabel}>💬 Message pour la classe</div>
        <p>{message}</p>
      </div>

      <button className={styles.restartBtn} onClick={onRestart}>
        ↩ Rejouer depuis le début
      </button>
    </div>
  )
}

// ── Outcome text based on average score ratio ─────────────

function getOutcome(avg) {
  if (avg >= 1.2) return {
    emoji: '🏆',
    title: 'Excellente classe !',
    sub: 'Vous avez été de formidables protecteurs de la forêt amazonienne !',
    message: "Grâce à vos choix réfléchis, la forêt et ses habitants se portent mieux qu'avant ! Vous avez prouvé qu'avec de bonnes décisions collectives, on peut préserver la biodiversité. Les futures générations vous remercient ! 🌿",
  }
  if (avg >= 0.9) return {
    emoji: '🌱',
    title: 'Bon travail, équipe !',
    sub: 'La forêt a survécu grâce à vos efforts collectifs.',
    message: "Vos décisions ont globalement protégé la forêt, même si certains animaux ont souffert. La nature est fragile et chaque choix compte. Continuez à apprendre et à agir pour l'environnement — vous avez le pouvoir de faire la différence ! 🌳",
  }
  if (avg >= 0.6) return {
    emoji: '⚠️',
    title: 'La forêt est fragilisée',
    sub: 'Certains de vos choix ont été difficiles pour les espèces.',
    message: "La forêt amazonienne a subi des pertes importantes. Mais il n'est pas trop tard ! Dans la vraie vie, des scientifiques et des associations travaillent chaque jour pour protéger ces écosystèmes. Vous pouvez vous aussi agir : réduire vos déchets, consommer local, et sensibiliser votre entourage. 🌍",
  }
  return {
    emoji: '🆘',
    title: 'La forêt est en grand danger !',
    sub: 'Les espèces ont beaucoup souffert de vos décisions.',
    message: "La biodiversité de l'Amazonie a été très endommagée. C'est le moment de comprendre pourquoi chaque choix est important. Rejouez en équipe et débattez davantage avant de décider ! Dans la vraie vie, des milliers d'espèces disparaissent chaque année à cause des activités humaines. Ensemble, on peut changer ça ! 🌱",
  }
}
