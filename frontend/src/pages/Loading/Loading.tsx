import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { useGameStore } from '../../store/gameStore'
import { GAME_CONFIG } from '../../config/game.config'

import Snowfall from '../../components/game/Snowfall'
import './Loading.css'

export default function Loading() {
  const navigate = useNavigate()

  // Состояние загрузки игрового мира
  const [progress, setProgress] = useState(0)

  // Получение глобальных настроек игры
  const snowfallEnabled = useGameStore(
    (state) => state.settings.snowfall
  )

  // Имитация игровой загрузки
  useEffect(() => {
    const duration = GAME_CONFIG.settings.loadingDuration
    const intervalTime = 60
    const startedAt = performance.now()

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - startedAt

      const nextProgress = Math.min(
        Math.floor((elapsed / duration) * 100),
        100
      )

      setProgress(nextProgress)

      // Останавливаем таймер после завершения загрузки
      if (nextProgress === 100) {
        window.clearInterval(interval)
      }
    }, intervalTime)

    return () => window.clearInterval(interval)
  }, [])

  // Проверка завершения загрузки
  const isLoaded = progress === 100

  // Выбор игровой подсказки в зависимости от загрузки
  const tipIndex = Math.min(
    Math.floor(
      (progress / 100) * GAME_CONFIG.loadingTips.length
    ),
    GAME_CONFIG.loadingTips.length - 1
  )

  const currentTip = GAME_CONFIG.loadingTips[tipIndex]

  // Переход к экрану авторизации
  const handleStart = () => {
    navigate('/login')
  }

  return (
    <main className="loading-screen">
      {/* Затемнение фонового изображения */}
      <div className="loading-overlay" />

      {/* Новогодняя анимация снега */}
      {snowfallEnabled && (
        <Snowfall
          count={GAME_CONFIG.settings.snowflakeCount}
        />
      )}

      {/* Основное содержимое заставки */}
      <div className="loading-content">
        <span className="loading-chapter">
          Глава I
        </span>

        <h1 className="loading-title">
          НОВЫЙ
          <br />
          ГОД
          <span>2027</span>
        </h1>

        <p className="loading-description">
          У каждой истории есть начало.
          <br />
          Женя! Сегодня начинается твоя...
        </p>

        {/* Индикатор загрузки игрового мира */}
        {!isLoaded ? (
          <div className="loading-status">
            <div className="loading-progress-info">
              <span>Загрузка игрового мира</span>
              <span>{progress}%</span>
            </div>

            <div
              className="loading-progress"
              role="progressbar"
              aria-label="Загрузка игрового мира"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="loading-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Меняющиеся игровые подсказки */}
            <p className="loading-tip" key={tipIndex}>
              {currentTip}
            </p>
          </div>
        ) : (
          /* Кнопка начала приключения */
          <button
            type="button"
            className="loading-start-button"
            onClick={handleStart}
          >
            Начать приключение
            <ArrowRight size={20} />
          </button>
        )}
      </div>

      {/* Авторская подпись */}
      <footer className="loading-footer">
        Специальное новогоднее издание от Полинки
      </footer>
    </main>
  )
}