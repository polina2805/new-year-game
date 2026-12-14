import GameScreen from '../../components/layout/GameScreen'

export default function Character() {
  return (
    <GameScreen
      title="Главный герой"
      description="Сегодня ты — главный герой этой истории."
      nextPath="/world"
    />
  )
}