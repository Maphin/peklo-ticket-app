import pinkMan from '../assets/pink-man.png';
import enter from '../assets/enter.png';
import atFirst from '../assets/atFirst.png';
import zori from '../assets/audio/zori.mp3'
import { useEffect, useRef } from 'react'

const LoginPage: React.FC = () => {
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
      <img
        src={atFirst}
        alt="peklo ticket"
        style={{
          position: 'absolute',
          top: '30%',
          left: '20%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
        }}
      />
      <img
        src={enter}
        alt="peklo ticket"
        style={{
          position: 'absolute',
          top: '45%',
          right: '1%',
          transform: 'translate(-40%, -50%)',
          zIndex: 10
        }}
      />
      <img
        src={pinkMan}
        alt="peklo ticket"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 5,
          cursor: 'pointer'
        }}
        onClick={() => {
          window.location.href = '/login-normally'
        }}
      />
      <audio ref={audioRef} src={zori} preload="auto" />
    </div>
  )
}

export default LoginPage;
