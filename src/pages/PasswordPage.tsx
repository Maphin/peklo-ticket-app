import React, { useState, useRef, useEffect } from 'react'
import passwordBG from '../assets/password-bg.jpg'
import passwordToHell from '../assets/password-to-hell.png'
import pass from '../assets/999.png'
import commentPass from '../assets/comment-pass.png'
import { useNavigate } from 'react-router'
import nineOrTenAudio from '../assets/audio/nine-or-ten.mp3'
import babaNeChyeAudio from '../assets/audio/baba-ne-chye.mp3'
import bez2010Audio from '../assets/audio/bez-20-10.mp3'
import finalAudio from '../assets/audio/ny-tak-how-much.mp3'

const ATTEMPT_SHOW_MS = 1600

const PasswordPage: React.FC = () => {
  const [code, setCode] = useState(['', '', ''])
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])
  const [attempt, setAttempt] = useState(0)
  const [visibleIdx, setVisibleIdx] = useState<number | null>(null)
  const hideTimer = useRef<number | undefined>(undefined)
  const attemptSoundsRef = useRef<HTMLAudioElement[]>([])
  const soundIndexRef = useRef(0)
  const navigate = useNavigate()

  const bubbles = [
    { text: "Дев'ять чи десять?", style: { top: '18%', left: '8%' } as React.CSSProperties },
    { text: 'Не чує баба', style: { top: '12%', right: '10%' } as React.CSSProperties },
    { text: "Без п'ятнадцяти десять?", style: { bottom: '28%', left: '14%' } as React.CSSProperties },
    { text: 'Останній шанс', style: { bottom: '22%', right: '12%' } as React.CSSProperties },
  ]

  const showBubble = (idx: number) => {
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current)
      hideTimer.current = undefined
    }
    setVisibleIdx(idx)
    hideTimer.current = window.setTimeout(() => setVisibleIdx(null), ATTEMPT_SHOW_MS)
  }

  const handleChange = (index: number, value: string) => {
    if (value !== '') {
      const sounds = attemptSoundsRef.current
      if (sounds.length > 0) {
        const index = soundIndexRef.current % sounds.length
        const sound = sounds[index]
        soundIndexRef.current = (index + 1) % sounds.length
        try {
          sound.currentTime = 0
          void sound.play()
        } catch {
          // ignore playback failures caused by autoplay policies
        }
      }
    }
    // First 4 fake attempts: show bubble, keep focus on first, do not store or show value
    if (attempt < 4) {
      if (value !== '') {
        showBubble(attempt)
        setAttempt(a => Math.min(a + 1, 4))
        setTimeout(() => inputsRef.current[0]?.focus(), 10)
      }
      return
    }

    if (attempt === 4 && value !== '') {
      navigate('/oleg')
      return
    }

    // Normal behavior after 4 attempts
    if (/^[0-9]?$/.test(value)) {
      const next = [...code]
      next[index] = value
      setCode(next)
      if (value && index < 2) inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0 && attempt >= 4) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  useEffect(() => {
    inputsRef.current[0]?.focus()
    const sources = [nineOrTenAudio, babaNeChyeAudio, bez2010Audio, finalAudio]
    attemptSoundsRef.current = sources.map((src) => {
      const audio = new Audio(src)
      audio.volume = 0.7
      audio.preload = 'auto'
      return audio
    })
    soundIndexRef.current = 0

    return () => {
      if (hideTimer.current !== undefined) {
        window.clearTimeout(hideTimer.current)
        hideTimer.current = undefined
      }
      attemptSoundsRef.current.forEach((audio) => {
        audio.pause()
      })
      attemptSoundsRef.current = []
    }
  }, [])

  return (
    <div
      style={{
        position: 'relative',
        backgroundColor: 'black',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
      }}
    >
      <img
        src={passwordBG}
        alt="background"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '40%',
          height: 'auto',
          zIndex: 2,
        }}
      />

      <img
        src={passwordToHell}
        alt="toHell"
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          transform: 'translate(-10%, -20%)',
          zIndex: 2,
        }}
      />

      <img
        src={pass}
        alt="pass"
        style={{
          position: 'absolute',
          top: '5%',
          right: '13%',
          transform: 'translate(-10%, -10%)',
          zIndex: 2,
        }}
      />

      {/* Password fields */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          zIndex: 3,
          width: '40%',
        }}
      >
        {code.map((digit, index) => (
          <input
            key={index}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={attempt < 4 ? '' : digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            ref={(el: any) => (inputsRef.current[index] = el)}
            style={{
              width: '10%',
              minWidth: 60,
              height: 80,
              backgroundColor: 'black',
              border: '2px solid #333',
              color: 'white',
              fontSize: 48,
              textAlign: 'center',
              outline: 'none',
              borderRadius: 5,
              boxShadow: '0 0 10px rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>

      {/* Red rectangle comment */}
      {visibleIdx !== null && visibleIdx < bubbles.length && (
        <div
          style={{
            position: 'absolute',
            zIndex: 5,
            ...bubbles[visibleIdx].style,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          {/* Flip ONLY the image */}
          <img
            src={commentPass}
            alt="comment"
            style={{
              width: '320px',
              height: '120px',
              objectFit: 'cover',
              filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.5))',
              transform: visibleIdx % 2 === 1 ? 'scaleX(-1)' : 'none',
              transition: 'transform 0.05s ease',
            }}
          />
          {/* Text stays normal (no transform) */}
          <span
            style={{
              position: 'absolute',
              padding: '0 16px',
              fontSize: 36,
              fontWeight: 400,
              color: '#5D9D60',
              textAlign: 'center',
              lineHeight: 1.2,
            }}
          >
            {bubbles[visibleIdx].text}
          </span>
        </div>
      )}
    </div>
  )
}

export default PasswordPage
