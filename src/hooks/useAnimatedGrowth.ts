import { useEffect, useRef, useState } from 'react'

// 시작과 끝이 부드럽게 이어지는 보간
export function useAnimatedGrowth(target: number) {
  const [value, setValue] = useState(target)
  const currentValue = useRef(target)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const from = currentValue.current

    let frameId = 0
    let startTime: number | null = null

    const finishImmediately = () => {
      cancelAnimationFrame(frameId)
      currentValue.current = target
      setValue(target)
    }

    const handlePreferenceChange = () => {
      if (media.matches) finishImmediately()
    }

    media.addEventListener('change', handlePreferenceChange)

    if (media.matches || from === target) {
      frameId = requestAnimationFrame(finishImmediately)
    } else {
      const delay = 500
      const duration = 1800

      const animate = (time: number) => {
        if (startTime === null) startTime = time

        const elapsed = time - startTime
        const progress = Math.min(
          Math.max((elapsed - delay) / duration, 0),
          1,
        )

        const eased = progress * progress * (3 - 2 * progress)
        const next = from + (target - from) * eased

        currentValue.current = next
        setValue(next)

        if (progress < 1) {
          frameId = requestAnimationFrame(animate)
        }
      }

      frameId = requestAnimationFrame(animate)
    }

    return () => {
      cancelAnimationFrame(frameId)
      media.removeEventListener('change', handlePreferenceChange)
    }
  }, [target])

  return value
}
