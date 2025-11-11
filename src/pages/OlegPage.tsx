import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const OlegPage: React.FC = () => {
  const navigate = useNavigate()

  const NEXT_ROUTE = '/password-enter';          // where to redirect
  const MAX_CLICKS = 12;            // set 9 if you want 9 clicks
  const BASE_SIZE = 64;            // starting font size (px)
  const SCALE_FACTOR = 0.7;       // how much smaller on each click (0.85 = -15%)
  const TRANSITION_MS = 250;       // animation speed for font-size (ms)

  const [clicks, setClicks] = useState(0)
  const [shouldNavigate, setShouldNavigate] = useState(false)

  const computedFontSize = Math.max(
    8,
    Math.round(BASE_SIZE * Math.pow(SCALE_FACTOR, clicks))
  )

  const onCryClick = () => {
    if (shouldNavigate) return
    setClicks((c) => {
      const next = c + 1
      if (next >= MAX_CLICKS) {
        setShouldNavigate(true)
      }
      return next
    })
  }

  const onCryTransitionEnd: React.TransitionEventHandler<HTMLDivElement> = (e) => {
    if (shouldNavigate && e.propertyName === 'font-size') {
      navigate(NEXT_ROUTE)
    }
  }

  return (
      <div
        style={{
          position: 'relative',
          backgroundColor: '#27E030',
          height: '100vh',
          width: '100vw',
          overflow: 'hidden',
        }}
      >
      <div
        style={{
          width: '80%',
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontWeight: 400,
          fontSize: '128px',
          color: '#FFA2A2',
        }}
      >
        ОЛЄГ, ТИ ШО ПЛАЧЕШ?
      </div>

      {/* ПЛАЧУ — shrinks on every click, redirects after MAX_CLICKS */}
      <div
        onClick={onCryClick}
        onTransitionEnd={onCryTransitionEnd}
        style={{
          width: '80%',
          position: 'absolute',
          top: '60%',
          left: '40%',
          transform: 'translate(-20%, -20%)',
          fontWeight: 400,
          fontSize: `${computedFontSize}px`,
          color: '#fff',
          cursor: 'pointer',
          userSelect: 'none',
          transition: `font-size ${TRANSITION_MS}ms ease, opacity ${TRANSITION_MS}ms ease`,
          opacity: shouldNavigate ? 0.8 : 1, // slight fade on the last step (optional)
        }}
        title="клікни, щоб зменшити"
      >
        ПЛАЧУ
      </div>

      <div
        style={{
          width: '80%',
          position: 'absolute',
          top: '70%',
          right: '10%',
          transform: 'translate(50%, 50%)',
          fontWeight: 400,
          fontSize: '64px',
          color: '#fff',
        }}
        onClick={() => {
          navigate(NEXT_ROUTE)
        }}
      >
        НЄ, Я СМІЮСЯ
      </div>
    </div>
  )
}

export default OlegPage
