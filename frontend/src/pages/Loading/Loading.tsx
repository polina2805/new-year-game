import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import Snowfall from '../../components/game/Snowfall'
import './Loading.css'

export default function Loading() {
  const navigate = useNavigate()

  const [progress, setProgress] = useState(0)

  // Имитация игровой загрузки
  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((previous) =>
        Math.min(previous + 2, 100)
      )
    }, 60)

    return () => window.clearInterval(interval)
  }, [])

  const isLoaded = progress === 100

  return (
    <main className="loading-screen">
      <div className="loading-overlay" />

      <Snowfall count={50} />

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
          Сегодня начинается твоя, Женя.
        </p>

        {!isLoaded ? (
          <div className="loading-status">
            <div className="loading-progress-info">
              <span>Загрузка игрового мира</span>
              <span>{progress}%</span>
            </div>

            <div className="loading-progress">
              <div
                className="loading-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : (
          <button
            className="loading-start-button"
            onClick={() => navigate('/login')}
          >
            Начать приключение
            <ArrowRight size={20} />
          </button>
        )}
      </div>

      <footer className="loading-footer">
        Специальное новогоднее издание от Полинки
      </footer>
    </main>
  )
}