import GameScreen from '../../components/layout/GameScreen'

export default function Login() {
  return (
    <GameScreen
      title="Добро пожаловать"
      description="Твоё приключение начинается здесь."
      nextPath="/character"
      buttonText="Войти в игру"
    />
  )
}