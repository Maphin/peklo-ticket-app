import React, { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router'
import passwordBG from '../assets/password-bg.jpg'
import passwordToHell from '../assets/password-to-hell.png'
import pass from '../assets/999.png'
import askaAudio from '../assets/audio/aska.mp3'

type PopupMeta = {
  id: string
  message: string
  offsetX: number
  offsetY: number
  rotation: number
  index: number
}

const MAX_ATTEMPTS = 5
const POPUPS_PER_SERIES = 5

const PasswordEnterPage: React.FC = () => {
  const [code, setCode] = useState<string[]>(['', '', ''])
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS)
  const [isLocked, setIsLocked] = useState(false)
  const [activePopup, setActivePopup] = useState<PopupMeta | null>(null)
  const [popupMessage, setPopupMessage] = useState('')
  const [popupIndex, setPopupIndex] = useState(0)
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const inputsRef = useRef<(HTMLInputElement | null)[]>([])
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const navigate = useNavigate()

  const playAska = useCallback(() => {
    if (!audioRef.current) return
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => {
      /* ignore autoplay block */
    })
  }, [])

  const generatePopup = useCallback(
    (message: string, index: number): PopupMeta => ({
      id: `${Date.now()}-${index}-${Math.random()}`,
      message,
      offsetX: Math.random() * 300 - 200,
      offsetY: Math.random() * 200 - 300,
      rotation: Math.random() * 40 - 20,
      index
    }),
    []
  )

  const startPopupSeries = useCallback(
    (message: string) => {
      setPopupMessage(message)
      setPopupIndex(0)
      setIsLocked(true)
      const first = generatePopup(message, 0)
      setActivePopup(first)
      playAska()
    },
    [generatePopup, playAska]
  )

  const resetFields = useCallback(() => {
    setCode(['', '', ''])
    inputsRef.current[0]?.focus()
  }, [])

  const handleChange = (index: number, value: string) => {
    if (isLocked) return
    if (!/^[0-9]?$/.test(value)) return

    const next = [...code]
    next[index] = value
    setCode(next)

    if (value && index < next.length - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isLocked) {
      e.preventDefault()
      return
    }

    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
    if (e.key === 'Enter') {
      const joined = code.join('')
      if (joined.length === 3 && joined === '666') navigate('/main')
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (isLocked) return
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 3)
    if (!pasted) return

    const filled = [...code]
    for (let i = 0; i < 3; i++) {
      filled[i] = pasted[i] ?? filled[i] ?? ''
    }
    setCode(filled)
    const nextIndex = Math.min(pasted.length, 2)
    inputsRef.current[nextIndex]?.focus()
  }

  const evaluateCode = useCallback(() => {
    if (isLocked) return
    const joined = code.join('')
    if (joined.length !== 3) return
    if (joined === '666') {
      navigate('/main')
      return
    }

    setAttemptsLeft((prev) => {
      const next = Math.max(prev - 1, 0)
      const msg =
        next > 0
          ? `${next} attempts left — the maw demands obedience.`
          : '0 attempts left — the abyss is laughing at you.'
      startPopupSeries(msg)
      return next
    })
  }, [code, isLocked, navigate, startPopupSeries])

  useEffect(() => {
    evaluateCode()
  }, [evaluateCode])

  useEffect(() => {
    if (attemptsLeft == 0) {
      const timeout = setTimeout(() => {
        navigate('/main')
      }, 1000)
      return () => clearTimeout(timeout)
    }
  }, [attemptsLeft])

  const handleClosePopup = () => {
    if (!activePopup) return
    const nextIndex = popupIndex + 1
    if (nextIndex < POPUPS_PER_SERIES) {
      setPopupIndex(nextIndex)
      const nextPopup = generatePopup(popupMessage, nextIndex)
      setActivePopup(nextPopup)
      playAska()
      return
    }
    setActivePopup(null)
    setPopupIndex(0)
    setIsLocked(false)
    if (attemptsLeft === 0) {
      setCode(['6', '6', '6'])
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current)
      redirectTimerRef.current = setTimeout(() => navigate('/main'), 1000)
    } else {
      resetFields()
    }
  }

  return (
    <div
      style={{
        position: 'relative',
        backgroundColor: 'black',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden'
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
          zIndex: 2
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
          zIndex: 2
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
          zIndex: 2
        }}
      />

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
          width: '40%'
        }}
      >
        {code.map((digit, index) => (
          <input
            key={index}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            ref={(el: any) => (inputsRef.current[index] = el)}
            aria-label={`Digit ${index + 1}`}
            disabled={isLocked}
            style={{
              width: '10%',
              minWidth: 60,
              height: 80,
              backgroundColor: isLocked ? '#1b0000' : 'black',
              border: '2px solid #333',
              color: 'white',
              fontSize: 48,
              textAlign: 'center',
              outline: 'none',
              borderRadius: 5,
              boxShadow: '0 0 10px rgba(255,255,255,0.2)',
              opacity: isLocked ? 0.5 : 1
            }}
          />
        ))}
      </div>

      {activePopup && (
        <div
          key={activePopup.id}
          style={{
            position: 'absolute',
            top: `calc(50% + ${activePopup.offsetY}px)`,
            left: `calc(50% + ${activePopup.offsetX}px)`,
            transform: `translate(-50%, -50%) rotate(${activePopup.rotation}deg)`,
            background: '#ff002b',
            color: '#fff',
            padding: '18px 30px',
            borderRadius: 12,
            boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
            zIndex: 10,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            border: '3px solid #ffffff',
            minWidth: 280,
            textAlign: 'center'
          }}
        >
          <div>{activePopup.message}</div>
          <button
            onClick={handleClosePopup}
            style={{
              marginTop: 12,
              background: '#000',
              color: '#ff002b',
              border: '2px solid #fff',
              padding: '6px 14px',
              cursor: 'pointer',
              fontWeight: 700,
              textTransform: 'uppercase'
            }}
          >
            Close
          </button>
        </div>
      )}

      {attemptsLeft === 0 && !activePopup && (
        <div
          style={{
            position: 'absolute',
            bottom: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            color: '#ffae00',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            zIndex: 4
          }}
        >
          Out of attempts. Better start praying.
        </div>
      )}

      <audio ref={audioRef} src={askaAudio} preload="auto" />
    </div>
  )
}

export default PasswordEnterPage
