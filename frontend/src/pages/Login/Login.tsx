import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  UserRound,
  LockKeyhole,
  ArrowRight,
  Fingerprint,
} from 'lucide-react'

import { useGameStore } from '../../store/gameStore'
import { GAME_CONFIG } from '../../config/game.config'

import Snowfall from '../../components/game/Snowfall'

import './Login.css'

export default function Login() {
  const navigate = useNavigate()

  // Данные игрового профиля
  const player = useGameStore((state) => state.player)
  const setPlayer = useGameStore((state) => state.setPlayer)

  // Глобальные настройки снега
  const snowfallEnabled = useGameStore(
    (state) => state.settings.snowfall
  )

  // Состояние формы
  const [name, setName] = useState(player?.name ?? '')
  const [accessCode, setAccessCode] = useState('')
  const [error, setError] = useState('')

  // Обработка входа в игру
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    setError('')

    const trimmedName = name.trim()

    // Проверка имени игрока
    if (trimmedName.length < 2) {
      setError('Пожалуйста, введи своё имя.')
      return
    }

    // Нормализация секретного кода
    // Поддержка русских и английских букв
    const normalizedCode = accessCode
      .trim()
      .toLowerCase()
      .replace(/а/g, 'a')
      .replace(/м/g, 'm')
      .replace(/р/g, 'p')
      .replace(/\s/g, '')

    // Временная проверка секретного кода
    if (normalizedCode !== 'a888mp77') {
      setError('Неверный код доступа. Попробуй ещё раз.')
      return
    }

    // Создаём профиль или сохраняем существующий прогресс
    setPlayer({
      name: trimmedName,
      level: player?.level ?? 1,
      balance: player?.balance ?? 1000,
    })

    // Переходим к знакомству с главным героем
    navigate('/character')
  }

  return (
    <main className="login-screen">
      {/* Затемнение фонового изображения */}
      <div className="login-overlay" />

      {/* Новогодняя анимация снега */}
      {snowfallEnabled && (
        <Snowfall
          count={GAME_CONFIG.settings.snowflakeCount}
        />
      )}

      {/* Основное содержимое экрана */}
      <div className="login-content">
        <span className="login-chapter">
          Глава I · 2027
        </span>

        {/* Игровая эмблема */}
        <div className="login-emblem">
          <Fingerprint size={38} />
        </div>

        <h1 className="login-title">
          ДОСТУП К ИГРЕ
        </h1>

        <p className="login-description">
          Эта история создана специально для тебя.
          <br />
          Готов узнать, что ждёт тебя этой ночью?
        </p>

        {/* Форма входа в игру */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Имя игрока */}
          <div className="login-field">
            <label htmlFor="player-name">
              Имя игрока
            </label>

            <div className="login-input-wrapper">
              <UserRound
                size={20}
                className="login-input-icon"
              />

              <input
                id="player-name"
                type="text"
                inputMode="text"
                lang="ru"
                placeholder="Введите своё имя"
                value={name}
                maxLength={30}
                autoComplete="given-name"
                onChange={(event) => {
                  setName(event.target.value)
                  setError('')
                }}
              />
            </div>
          </div>

          {/* Секретный код доступа */}
          <div className="login-field">
            <label htmlFor="access-code">
              Секретный код
            </label>

            <div className="login-input-wrapper">
              <LockKeyhole
                size={20}
                className="login-input-icon"
              />

              <input
                id="access-code"
                type="text"
                inputMode="text"
                lang="ru"
                placeholder="Введите код доступа"
                value={accessCode}
                maxLength={20}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                onChange={(event) => {
                  setAccessCode(event.target.value)
                  setError('')
                }}
              />
            </div>
          </div>

          {/* Сообщение об ошибке */}
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          {/* Кнопка входа */}
          <button
            type="submit"
            className="login-submit"
          >
            Войти в игру
            <ArrowRight size={20} />
          </button>

          <p className="login-form-note">
            Приглашение действительно только для тебя
          </p>
        </form>

        {/* Авторская подпись */}
        <footer className="login-footer">
          Специальное новогоднее издание от Полинки
        </footer>
      </div>
    </main>
  )
}