import { useMemo } from 'react'
import './Snowfall.css'

interface SnowfallProps {
  count?: number
}

export default function Snowfall({
  count = 40,
}: SnowfallProps) {
  // Генерируем параметры снежинок
  const snowflakes = useMemo(() => {
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * -15,
      opacity: Math.random() * 0.6 + 0.3,
    }))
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