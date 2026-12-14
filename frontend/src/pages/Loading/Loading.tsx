import GameScreen from '../../components/layout/GameScreen'

export default function Loading() {
  return (
    <GameScreen
      title="Новый год 2027"
      description="У каждой истории есть начало."
      nextPath="/login"
      buttonText="Начать игру"
    />
  )
}