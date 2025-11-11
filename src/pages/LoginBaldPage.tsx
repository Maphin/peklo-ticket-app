import baldMan from '../assets/bald-man.jpg';
import enter from '../assets/enter.png';
import atFirst from '../assets/atFirst.png';
import yavorina from '../assets/audio/yavorina.mp3'
import { useEffect, useRef } from 'react'

const LoginBaldPage: React.FC = () => {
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
                src={baldMan}
                alt="peklo ticket"
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 5,
                    height: '100%'
                }}
            />
            <div style={{
                position: 'absolute',
                display: 'flex',
                width: '168px',
                height: '68px',
                borderRadius: '71px',
                background: '#FD0000',
                color: '#fff',
                textAlign: 'center',
                alignItems: 'center',
                top: '50%',
                left: '35%',
                zIndex: 10,
                cursor: 'pointer'
            }}
                onClick={() => {
                    window.location.href = '/logged-in'
                }}
            >
                А липи цвітуть, духмяні, духмяні
            </div>
            <div style={{
                position: 'absolute',
                display: 'flex',
                width: '276px',
                height: '48px',
                borderRadius: '71px',
                background: '#4400FF',
                color: '#fff',
                textAlign: 'center',
                alignItems: 'center',
                top: '51%',
                right: '32%',
                zIndex: 10,
                cursor: 'pointer'
            }}
                onClick={() => {
                    window.location.href = '/logged-in'
                }}
            >
                На могилі моїй посадіть молоду яворину
            </div>
            <audio ref={audioRef} src={yavorina} preload="auto" />
        </div>
    )
}

export default LoginBaldPage;
