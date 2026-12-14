import React, { useCallback, useState } from 'react'

import Home from '../qD3ACq3F28qQpL7SZS421z.screen'
import BookAPickup from '../td5MJmktRbpvPGwonq3WzJ.screen'

const HOME = 'qD3ACq3F28qQpL7SZS421z'
const BOOK = 'td5MJmktRbpvPGwonq3WzJ'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

type Props = { start?: string }

export default function Prototype({ start }: Props) {
  const [screen, setScreen] = useState(() => start ?? HOME)
  const [service, setService] = useState('wash-fold')
  const [scrollTo, setScrollTo] = useState<string | null>(null)
  const clearScroll = useCallback(() => setScrollTo(null), [])

  if (screen === BOOK) {
    return (
      <BookAPickup
        step="service"
        service={service}
        onExit={() => {
          setScreen(HOME)
          window.scrollTo({ top: 0 })
        }}
      />
    )
  }

  return (
    <Home
      scrollTo={scrollTo}
      onScrolled={clearScroll}
      onBook={(id) => {
        if (id) setService(id)
        setScreen(BOOK)
        window.scrollTo({ top: 0 })
      }}
    />
  )
}
