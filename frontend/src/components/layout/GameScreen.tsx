import { Link } from 'react-router-dom'

interface GameScreenProps {
  title: string
  description: string
  nextPath?: string
  buttonText?: string
}

export default function GameScreen({
  title,
  description,
  nextPath,
  buttonText = 'Продолжить',
}: GameScreenProps) {
  return (
    <main className="game-screen">
      <span className="chapter-label">
        Глава I · Новый год 2027
      </span>

      <h1>{title}</h1>

      <p>{description}</p>

      {nextPath && (
        <Link className="game-button" to={nextPath}>
          {buttonText}
        </Link>
      )}
    </main>
  )
}