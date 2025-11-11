import basketATB from '../assets/basket-atb.png'
import vomitting from '../assets/face-vomiting.png'
import nextBtn from '../assets/ticket-shop/next-btn.png'
import header from '../assets/ticket-shop/header.png'
import slots from '../assets/ticket-shop/slots.png'
import cursor from '../assets/ticket-shop/cursor_48x48.png'
import slotsv2 from '../assets/ticket-shop/slots_v2.png'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './ticketShop/index.css'
import plus from '../assets/ticket-shop/plus.png'
import friend from '../assets/ticket-shop/friend.jpg'
import pm from '../assets/ticket-shop/pm.jpg'
import mentor from '../assets/ticket-shop/mentor.jpg'
import drm from '../assets/ticket-shop/drm.jpg'
import teamlead from '../assets/ticket-shop/teamlead.jpg'
import neighbour from '../assets/ticket-shop/neighbour.jpg'
import cat from '../assets/ticket-shop/cat.jpg'
import detectiveAutio from '../assets/audio/detective.mp3'

type ShopSlot = {
  id: string
  title: string
  subtitle?: string
  avatar?: string
  top: string
  left: string
}

const MIN_TICKETS = -100;
const MAX_TICKETS = 99;

const SHOP_SLOTS: ShopSlot[] = [
  {
    id: 'cat',
    title: 'СЮРПРИЗ\nкот у мішку',
    avatar: cat,
    top: '33%',
    left: '24%'
  },
  {
    id: 'friend',
    title: 'для друга',
    avatar: friend,
    top: '28%',
    left: '40%'
  },
  {
    id: 'project',
    title: 'для прод\nжекта',
    avatar: pm,
    top: '28%',
    left: '56%'
  },
  {
    id: 'teamlead',
    title: 'для тімліда',
    avatar: teamlead,
    top: '33%',
    left: '72%'
  },
  {
    id: 'drm',
    title: 'для DRM',
    avatar: drm,
    top: '75%',
    left: '26%'
  },
  {
    id: 'mentor',
    title: 'для ментора',
    avatar: mentor,
    top: '70%',
    left: '42%'
  },
  {
    id: 'neighbour',
    title: 'для\n сусіда\nз перфо\nратором',
    avatar: neighbour,
    top: '71%',
    left: '58%'
  },
  {
    id: 'rusnia',
    title: 'для русні',
    avatar: vomitting,
    top: '76%',
    left: '74%'
  }
]

type TicketShopItemsProps = {
  selectedIds: string[]
  onToggle: (slotId: string) => void
}

const TicketShopItems: React.FC<TicketShopItemsProps> = ({ selectedIds, onToggle }) => {
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds])

  return (
    <div className="shop-container">
      <img className="slots-background" src={slotsv2} alt="ticket slots reveal" />
      <div className="slots-grid">
        {SHOP_SLOTS.map((slot) => {
          const isSelected = selectedSet.has(slot.id)

          return (
            <div
              key={slot.id}
              className={`slot-card${isSelected ? ' selected' : ''}`}
              style={{ top: slot.top, left: slot.left }}
            >
              <div
                className="slot-plus"
                role="button"
                aria-pressed={isSelected}
                aria-label={isSelected ? `Прибрати ${slot.title} із кошика` : `Додати ${slot.title} у кошик`}
                onClick={(event) => {
                  event.stopPropagation()
                  onToggle(slot.id)
                }}
              >
                {isSelected ? '✓' : <img src={plus} alt="" width={40} height={40} />}
              </div>
              <div
                className="slot-frame"
                role="button"
                tabIndex={0}
                onClick={() => onToggle(slot.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onToggle(slot.id)
                  }
                }}
              >
                <span className="slot-outline" />
                {slot.avatar ? (
                  <img className="slot-avatar" src={slot.avatar} alt={slot.title} />
                ) : (
                  <div className="slot-avatar slot-avatar--placeholder">?</div>
                )}
                <div className="slot-title">{slot.title}</div>
                {slot.subtitle ? <div className="slot-subtitle">{slot.subtitle}</div> : null}
              </div>
            </div>
          )
        })}
      </div>
      {/* <div className="slots-counter">
        <span>у кошику</span>
        <strong>{selectedSet.size}</strong>
      </div> */}
    </div>
  )
}

const TicketShopPage: React.FC = () => {
  const [ticketsCount, setTicketsCount] = useState(27)
  const [scratchProgress, setScratchProgress] = useState(0)
  const [selectedSlotIds, setSelectedSlotIds] = useState<string[]>([])
  const [luckyName, setLuckyName] = useState('')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)
  const isScratchingRef = useRef(false)
  const lastPointRef = useRef<{ x: number, y: number } | null>(null)
  const brushSize = 46
  const progressFrameRef = useRef<number | null>(null)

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

  const isPositiveNumberOfTickets = ticketsCount > 0;

  const canProceed = selectedSlotIds.length > 0 && luckyName.trim().length > 0 && isPositiveNumberOfTickets;

  const handleNext = () => {
    if (!canProceed) return
    window.location.href = '/zone'
  };

  const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const rebuildCover = useCallback(() => {
    const canvas = canvasRef.current
    const image = imageRef.current
    if (!canvas || !image) return

    const rect = image.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const ratio = window.devicePixelRatio || 1
    canvas.width = rect.width * ratio
    canvas.height = rect.height * ratio
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    const context = canvas.getContext('2d')
    if (!context) return

    if (typeof context.resetTransform === 'function') {
      context.resetTransform()
    } else {
      context.setTransform(1, 0, 0, 1, 0, 0)
    }

    context.scale(ratio, ratio)
    context.globalCompositeOperation = 'source-over'
    context.clearRect(0, 0, rect.width, rect.height)

    const gradient = context.createLinearGradient(0, 0, rect.width, rect.height)
    gradient.addColorStop(0, 'rgba(24, 17, 13, 0.96)')
    gradient.addColorStop(1, 'rgba(9, 6, 4, 0.97)')
    context.fillStyle = gradient
    context.fillRect(0, 0, rect.width, rect.height)

    const specks = Math.max(40, Math.floor((rect.width * rect.height) / 1600))
    for (let i = 0; i < specks; i++) {
      const size = Math.random() * 18 + 6
      const x = Math.random() * rect.width
      const y = Math.random() * rect.height
      context.save()
      context.globalAlpha = 0.06 + Math.random() * 0.06
      context.fillStyle = Math.random() > 0.5 ? '#ffdc8c' : '#382820'
      context.beginPath()
      context.ellipse(
        x,
        y,
        size,
        size * (0.2 + Math.random() * 0.8),
        Math.random() * Math.PI,
        0,
        Math.PI * 2
      )
      context.fill()
      context.restore()
    }

    context.globalAlpha = 1
    context.strokeStyle = 'rgba(255, 204, 128, 0.18)'
    context.lineWidth = 3
    context.strokeRect(1.5, 1.5, rect.width - 3, rect.height - 3)

    contextRef.current = context
    setScratchProgress(0)
  }, [])

  const getPoint = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    }
  }, [])

  const updateProgress = useCallback(() => {
    const canvas = canvasRef.current
    const context = contextRef.current
    if (!canvas || !context) return

    const width = canvas.width
    const height = canvas.height
    if (!width || !height) return

    let data: ImageData
    try {
      data = context.getImageData(0, 0, width, height)
    } catch (error) {
      return
    }

    const sampleStep = Math.max(1, Math.floor(Math.sqrt((width * height) / 40000)))
    let total = 0
    let cleared = 0
    const pixels = data.data

    for (let y = 0; y < height; y += sampleStep) {
      for (let x = 0; x < width; x += sampleStep) {
        const alpha = pixels[(y * width + x) * 4 + 3]
        if (alpha <= 32) cleared++
        total++
      }
    }

    if (!total) return
    const ratio = Math.min(1, cleared / total)
    setScratchProgress(ratio)
  }, [])

  const scheduleProgressUpdate = useCallback(() => {
    if (progressFrameRef.current !== null) return
    progressFrameRef.current = window.requestAnimationFrame(() => {
      progressFrameRef.current = null
      updateProgress()
    })
  }, [updateProgress])

  const handleToggleSlot = useCallback((slotId: string) => {
    setSelectedSlotIds((prev) => {
      const exists = prev.includes(slotId)
      if (exists) {
        return prev.filter((id) => id !== slotId)
      }
      return [...prev, slotId]
    })
  }, [])

  const eraseStroke = useCallback((fromPoint: { x: number, y: number } | null, toPoint: { x: number, y: number }) => {
    const context = contextRef.current
    if (!context) return

    context.save()
    context.globalCompositeOperation = 'destination-out'
    context.lineJoin = 'round'
    context.lineCap = 'round'
    context.lineWidth = brushSize
    context.beginPath()
    if (fromPoint) {
      context.moveTo(fromPoint.x, fromPoint.y)
    } else {
      context.moveTo(toPoint.x, toPoint.y)
    }
    context.lineTo(toPoint.x, toPoint.y)
    context.stroke()
    context.restore()

    context.save()
    context.globalCompositeOperation = 'destination-out'
    const glow = context.createRadialGradient(
      toPoint.x,
      toPoint.y,
      Math.max(4, brushSize * 0.2),
      toPoint.x,
      toPoint.y,
      brushSize * 0.9
    )
    glow.addColorStop(0, 'rgba(0,0,0,0.75)')
    glow.addColorStop(0.7, 'rgba(0,0,0,0.08)')
    glow.addColorStop(1, 'rgba(0,0,0,0)')
    context.fillStyle = glow
    context.beginPath()
    context.arc(toPoint.x, toPoint.y, brushSize, 0, Math.PI * 2)
    context.fill()
    context.restore()
    scheduleProgressUpdate()
  }, [brushSize, scheduleProgressUpdate])

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    event.preventDefault()
    const point = getPoint(event)
    if (!point) return
    isScratchingRef.current = true
    lastPointRef.current = point
    eraseStroke(null, point)
    event.currentTarget.setPointerCapture(event.pointerId)
  }, [eraseStroke, getPoint])

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isScratchingRef.current) return
    event.preventDefault()
    const point = getPoint(event)
    if (!point) return
    eraseStroke(lastPointRef.current, point)
    lastPointRef.current = point
  }, [eraseStroke, getPoint])

  const endScratch = useCallback((event: React.PointerEvent<HTMLCanvasElement>) => {
    if (isScratchingRef.current) {
      isScratchingRef.current = false
      lastPointRef.current = null
    }
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    scheduleProgressUpdate()
  }, [scheduleProgressUpdate])

  useEffect(() => {
    const onResize = () => rebuildCover()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [rebuildCover])

  useEffect(() => {
    const image = imageRef.current
    if (image && image.complete) {
      rebuildCover()
    }
  }, [rebuildCover])

  useEffect(() => {
    return () => {
      if (progressFrameRef.current !== null) {
        cancelAnimationFrame(progressFrameRef.current)
      }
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
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex' }}>
        <img
          src={header}
          alt="header"
          style={{
            margin: '10px 20px'
          }}
        />
      </div>

      {/* Centered Slots */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {scratchProgress >= 0.5 ? (
          <TicketShopItems selectedIds={selectedSlotIds} onToggle={handleToggleSlot} />
        ) : (
          <div
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '70vh'
            }}
            className='main'
          >
            <img
              ref={imageRef}
              src={slots}
              alt="main"
              onLoad={rebuildCover}
              style={{
                display: 'block',
                width: '100%',
                maxHeight: '90vh',
                objectFit: 'contain',
                cursor: `url(${cursor}) 24 24, auto`,
                userSelect: 'none',
              }}
            />
            <canvas
              ref={canvasRef}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                cursor: `url(${cursor}) 24 24, auto`,
                touchAction: 'none'
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endScratch}
              onPointerLeave={endScratch}
              onPointerCancel={endScratch}
            />
          </div>
        )}
      </div>

      <div
        style={{
          fontFamily: 'Comic Neue',
          position: 'absolute',
          color: '#fff',
          top: '50%',
          left: '5%',
          transform: 'translateY(-50%)'
        }}>
        Для кого обираєш квиток?
      </div>
      <div style={{
        position: 'sticky',
        bottom: 0,
        padding: '40px 60px',
        background: 'transparent',
        display: 'flex',
        justifyContent: 'flex-start',
        gap: 45,
        alignItems: 'flex-start'
      }}>
        <img
          src={basketATB}
          alt="basketATB"
        />
        <img
          src={vomitting}
          alt="vomitting"
        />
      </div>
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '13%',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          width: '320px'
        }}>
          <label htmlFor="lucky-name" style={{ color: '#fff', fontSize: 16 }}>Введіть імʼя щасливчика</label>
          <input
            id="lucky-name"
            value={luckyName}
            onChange={(event) => setLuckyName(event.target.value)}
            placeholder="Печальний Роман"
            style={{
              width: '100%',
              height: '100px',
              background: '#ff0000',
              color: '#fff',
              padding: '0 18px',
              fontSize: '18px',
              outline: 'none',
              boxShadow: '0 10px 24px rgba(0,0,0,0.35)'
            }}
          />
        </div>
      <div style={{ position: 'absolute', display: 'flex', gap: 35, top: '45%', right: '23%', color: '#fff' }}>Скільки квитків?</div>
      <div style={{ position: 'absolute', display: 'flex', gap: 35, top: '50%', right: '10%' }}>
        <div style={{ width: '100px', height: '100px', background: '#FD0000', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ cursor: 'pointer', color: '#fff', fontSize: 28 }} onClick={() =>
            setTicketsCount(prev => {
              const low = Math.min(prev + 1, MAX_TICKETS);
              if (low > MAX_TICKETS) return prev;
              return randInt(low, MAX_TICKETS);
            })
          }>+</span>
        </div>
        <div style={{ width: '100px', height: '100px', background: '#FD0000', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ color: '#fff', fontSize: 28 }}>{ticketsCount}</span>
        </div>
        <div style={{ width: '100px', height: '100px', background: '#FD0000', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ cursor: 'pointer', color: '#fff', fontSize: 28 }} onClick={() =>
            setTicketsCount(prev => {
              const high = Math.max(prev - 1, MIN_TICKETS);
              if (high < MIN_TICKETS) return prev;
              return randInt(MIN_TICKETS, high);
            })
          }>-</span>
        </div>
      </div>
      <div
        style={{
          position: 'sticky',
          bottom: 0,
          padding: '40px 100px',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <button
          onClick={handleNext}
          disabled={!canProceed}
          aria-disabled={!canProceed}
          title={canProceed ? 'Далі' : 'Спочатку обери квиток'}
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            opacity: canProceed ? 1 : 0.45,
            filter: canProceed ? 'none' : 'grayscale(0.6)',
            cursor: canProceed ? 'pointer' : 'not-allowed',
          }}
        >
          <img src={nextBtn} alt="next" draggable={false} />
        </button>
      </div>
      <audio ref={audioRef} src={detectiveAutio} preload="auto" />
    </div>
  )
}

export default TicketShopPage
