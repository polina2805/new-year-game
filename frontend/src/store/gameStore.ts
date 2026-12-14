import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type {
  Player,
  Car,
  Companion,
  GameSettings,
  GameProgress,
} from '../types/game.types'

interface GameState {
  player: Player | null
  car: Car | null
  companion: Companion | null

  progress: GameProgress
  settings: GameSettings

  setPlayer: (player: Player) => void
  setCar: (car: Car) => void
  setCompanion: (companion: Companion) => void

  addBalance: (amount: number) => void
  completeMission: (missionId: string) => void
  completeChapter: () => void

  updateSettings: (
    settings: Partial<GameSettings>
  ) => void

  resetGame: () => void
}

const initialProgress: GameProgress = {
  currentChapter: 1,
  completedMissions: [],
  isChapterCompleted: false,
}

const initialSettings: GameSettings = {
  music: true,
  soundEffects: true,
  snowfall: true,
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      player: null,
      car: null,
      companion: null,

      progress: initialProgress,
      settings: initialSettings,

      // Сохранение профиля игрока
      setPlayer: (player) => set({ player }),

      // Сохранение автомобиля
      setCar: (car) => set({ car }),

      // Сохранение компаньона
      setCompanion: (companion) =>
        set({ companion }),

      // Пополнение игрового баланса
      addBalance: (amount) =>
        set((state) => ({
          player: state.player
            ? {
                ...state.player,
                balance: state.player.balance + amount,
              }
            : null,
        })),

      // Отметка о выполнении миссии
      completeMission: (missionId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            completedMissions: [
              ...new Set([
                ...state.progress.completedMissions,
                missionId,
              ]),
            ],
          },
        })),

      // Завершение главы
      completeChapter: () =>
        set((state) => ({
          progress: {
            ...state.progress,
            isChapterCompleted: true,
          },
        })),

      // Изменение настроек
      updateSettings: (settings) =>
        set((state) => ({
          settings: {
            ...state.settings,
            ...settings,
          },
        })),

      // Сброс игрового прогресса
      resetGame: () =>
        set({
          player: null,
          car: null,
          companion: null,
          progress: initialProgress,
          settings: initialSettings,
        }),
    }),

    {
      name: 'new-year-game-storage',
      version: 1,
    }
  )
)