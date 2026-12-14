import { useMemo } from 'react'
import './Snowfall.css'

interface SnowfallProps {
  count?: number
}

// Генерация предсказуемого псевдослучайного числа
function seededRandom(seed: number): number {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453

  return value - Math.floor(value)
}

export default function Snowfall({
  count = 40,
}: SnowfallProps) {
  // Генерируем стабильные параметры снежинок
  const snowflakes = useMemo(() => {
    return Array.from({ length: count }, (_, index) => {
      const seed = index * 5 + 1

      return {
        id: index,
        left: seededRandom(seed) * 100,
        size: seededRandom(seed + 1) * 4 + 2,
        duration: seededRandom(seed + 2) * 10 + 8,
        delay: seededRandom(seed + 3) * -15,
        opacity: seededRandom(seed + 4) * 0.6 + 0.3,
      }
    })
  }, [count])

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((snowflake) => (
        <span
          key={snowflake.id}
          className="snowflake"
          style={{
            left: `${snowflake.left}%`,
            width: `${snowflake.size}px`,
            height: `${snowflake.size}px`,
            animationDuration: `${snowflake.duration}s`,
            animationDelay: `${snowflake.delay}s`,
            opacity: snowflake.opacity,
          }}
        />
      ))}
    </div>
  )
}