import left from '../assets/logged-in/left.jpg'
import right from '../assets/logged-in/right.jpg'
import boy from '../assets/logged-in/boy.jpg'
import ivoBobulAudio from '../assets/audio/ivo-bobul.mp3'
import { useEffect, useRef } from 'react'

const LoggedInPage: React.FC = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null)

    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        audio.volume = 0.2
        audio.currentTime = 0
        audio.play().catch(() => {})

        const stopAudio = () => {
            audio.pause()
            audio.currentTime = 0
        }

        const handleKeyDown = () => stopAudio()
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            stopAudio()
        }
    }, [])

  return (
    <div
      style={{
        position: 'relative',
        backgroundColor: '#000',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
      }}
    >
      {new Array(25).fill(null).map((_, index) => (
        <div
          key={`sparkle-${index}`}
          style={{
            position: 'absolute',
            width: `${20 + (index % 4) * 14}px`,
            height: `${20 + (index % 4) * 14}px`,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${50 + index * 8}, ${140 + index * 4}, ${200 - index * 5}, 0.9), transparent)`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `sparkle-${index % 5} ${3 + (index % 4)}s linear infinite`,
            mixBlendMode: 'screen',
            zIndex: 2,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'conic-gradient(from 0deg, #ff00f7, #ffef0a, #00f2ff, #ff00f7)',
          opacity: 0.15,
          animation: 'spinGlow 12s linear infinite',
          zIndex: 1,
        }}
      />
      <img
        src={left}
        alt="peklo ticket"
        style={{
          position: 'absolute',
          left: '-10%',
          zIndex: 10,
        }}
      />
      <div style={{
        position: 'absolute',
        left: '35%',
        display: 'inline-block',
        fontFamily: 'Monotype Corsiva',
        fontWeight: 400,
        fontSize: 128,
        color: '#27E030'
      }}>
        Ви увійшли
      </div>
      <img
        src={right}
        alt="peklo ticket"
        style={{
          position: 'absolute',
          right: '-10%',
          zIndex: 10
        }}
      />
      <img
        src={boy}
        alt="peklo ticket"
        style={{
          position: 'absolute',
          top: '52%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 5,
        }}
      />
      <div style={{
        position: 'absolute',
        display: 'flex',
        width: '250px',
        height: '22px',
        color: '#fff',
        textAlign: 'center',
        alignItems: 'center',
        bottom: '10%',
        left: '45%',
        zIndex: 10,
        cursor: 'pointer',
      }}
        onClick={() => {
          window.location.href = '/ticket-shop'
        }}
      >
        А липи цвітуть, духмяні, духмяні
      </div>
      <audio ref={audioRef} src={ivoBobulAudio} preload="auto" />
    </div>
  )
}

export default LoggedInPage;
