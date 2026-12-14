// Профиль игрока
export interface Player {
    name: string
    level: number
    balance: number
  }
  
  // Конфигурация автомобиля
  export interface Car {
    model: string
    color: string
    wheels: string
    spoiler: string
    plateNumber: string
    name: string
  }
  
  // Компаньон игрока
  export interface Companion {
    name: string
    appearance: string
    accessory: string
  }
  
  // Игровые настройки
  export interface GameSettings {
    music: boolean
    soundEffects: boolean
    snowfall: boolean
  }
  
  // Игровой прогресс
  export interface GameProgress {
    currentChapter: number
    completedMissions: string[]
    isChapterCompleted: boolean
  }