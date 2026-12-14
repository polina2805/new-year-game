import GameScreen from '../../components/layout/GameScreen'

export default function Garage() {
  return (
    <GameScreen
      title="Твой гараж"
      description="Создай автомобиль своей мечты."
      nextPath="/companion"
      buttonText="Сохранить автомобиль"
    />
  )
}