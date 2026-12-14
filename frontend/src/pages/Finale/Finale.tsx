import GameScreen from '../../components/layout/GameScreen'

export default function Finale() {
  return (
    <GameScreen
      title="С Новым годом!"
      description="Твоя история только начинается."
      nextPath="/chapter-2"
      buttonText="Что дальше?"
    />
  )
}