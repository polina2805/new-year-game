import GameScreen from '../../components/layout/GameScreen'

export default function WorldMap() {
  return (
    <GameScreen
      title="Новогодний город"
      description="Город готовится к наступлению Нового года."
      nextPath="/missions"
      buttonText="Открыть миссии"
    />
  )
}