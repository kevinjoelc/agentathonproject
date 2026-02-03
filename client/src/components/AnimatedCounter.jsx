import React, { useEffect, useState } from 'react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const AnimatedCounter = ({ value, duration = 1000, className = '' }) => {
  const [count, setCount] = useState(0)
  const [ref, isVisible] = useIntersectionObserver()

  useEffect(() => {
    if (!isVisible) return

    const numericValue = parseFloat(value.replace(/[^\d.]/g, ''))
    const increment = numericValue / (duration / 16)
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, value, duration])

  const formatValue = (num) => {
    const suffix = value.replace(/[\d.]/g, '')
    if (suffix.includes('%')) return `${Math.round(num)}%`
    if (suffix.includes('x')) return `${Math.round(num)}x`
    if (suffix.includes('s')) return `${num.toFixed(1)}s`
    return Math.round(num).toString()
  }

  return (
    <div ref={ref} className={className}>
      {formatValue(count)}
    </div>
  )
}

export default AnimatedCounter