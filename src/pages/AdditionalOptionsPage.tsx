import { useEffect, useRef, useState } from "react"
import header from "../assets/header-peklo.png"
import skelet from "../assets/additional/skelet.png"
import basketATB from "../assets/basket-atb.png"
import vomitting from "../assets/face-vomiting.png"
import "./additionalOptions/index.css"
import screamerAudio from '../assets/audio/screamer.mp3'

const vomitMessages = [
  "Ти гарчиш — ми записуємо цей товар у “фу-каталог”.",
  "Зомбі навіть не клюнули… додано в “мозки не їсти”.",
  "Відьма схвалила: товар летить на мітлі в бан-лист.",
  "Солодощі чи капості? Капості. В неулюблені!",
  "Буу! Ще один антіфаворит для привида смаку."
]

type OptionContent = {
  title: string
  body: string
  icons: string[]
  color: string
  margin: string
  padding: string
}

const optionsContent: OptionContent[] = [
  {
    title: "Кобзон",
    body: "Забронювати квиток на концерт кобзона",
    icons: [vomitting, basketATB],
    color: '#FFB253',
    margin: "18px 12px 22px 14px",
    padding: "16px 24px 12px 18px"
  },
  {
    title: "Потапік",
    body: "Забронювати квиток на концерт потапа (очікується)",
    icons: [vomitting, basketATB],
    color: '#40E5DA',
    margin: "24px 10px 14px 20px",
    padding: "12px 18px 20px 10px"
  },
  {
    title: "Краківська ковбаса",
    body: "Побиття палицями краківської ковбаси",
    icons: [vomitting, basketATB],
    color: '#FBFF00',
    margin: "14px 26px 18px 12px",
    padding: "20px 12px 16px 14px"
  },
  {
    title: "тортури манною кашею з грудочками",
    body: "тортури манною кашею з грудочками",
    icons: [vomitting, basketATB],
    color: '#FF0000',
    margin: "28px 16px 12px 18px",
    padding: "14px 22px 18px 12px"
  },
  {
    title: "сауна з рідкого азоту",
    body: "сауна з рідкого азоту",
    icons: [vomitting, basketATB],
    color: '#40E5DA',
    margin: "12px 20px 24px 16px",
    padding: "18px 14px 10px 22px"
  },
  {
    title: "пивні іньєкції",
    body: "пивні іньєкції (VIP послуга)",
    icons: [vomitting, basketATB],
    color: '#8A38F5',
    margin: "20px 14px 16px 26px",
    padding: "16px 18px 14px 12px"
  },
  {
    title: "ароматерапія шкарпетками тривалої витримки",
    body: "ароматерапія шкарпетками тривалої витримки",
    icons: [vomitting, basketATB],
    color: '#4400FF',
    margin: "22px 18px 20px 10px",
    padding: "12px 16px 18px 24px"
  },
  {
    title: "лекція бла-бла",
    body: "лекція на тему:\n “Філософія Сократа, Софокла та\n Арістотеля та її роль в глобальному потеплінні планети”",
    icons: [vomitting, basketATB],
    color: '#40E5DA',
    margin: "16px 24px 14px 22px",
    padding: "20px 10px 16px 18px"
  },
]

const footerText = `
до речі, 
вам великий чи маленький?
карта є?
Мобільний бажаєте поповнити?
купіть наклейку за 5 грн
А мілкіших грошей нема?`;

const AdditionalOptionsPage: React.FC = () => {
  const [jawOpen, setJawOpen] = useState(false)
  const [closingVisible, setClosingVisible] = useState(false)
  const [popupMessage, setPopupMessage] = useState<string | null>(null)
  const [activePumpkin, setActivePumpkin] = useState<{ title: string; sequence: number } | null>(null)

  const optionsRef = useRef<HTMLElement | null>(null)
  const closingRef = useRef<HTMLElement | null>(null)
  const pumpkinTimerRef = useRef<number | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        audio.volume = 0.3
        audio.currentTime = 0.3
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

  useEffect(() => {
    return () => {
      if (pumpkinTimerRef.current !== null) {
        window.clearTimeout(pumpkinTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const optionsSection = optionsRef.current
    if (!optionsSection) return

    const observer = new IntersectionObserver(
      ([entry]) => setJawOpen(entry.isIntersecting),
      { threshold: 0.2 }
    )

    observer.observe(optionsSection)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const endSection = closingRef.current
    if (!endSection) return

    const observer = new IntersectionObserver(
      ([entry]) => setClosingVisible(entry.isIntersecting),
      { threshold: 0.3 }
    )

    observer.observe(endSection)
    return () => observer.disconnect()
  }, [])

  const handleVomittingClick = (title: string) => {
    const randomIndex = Math.floor(Math.random() * vomitMessages.length)
    const message = vomitMessages[randomIndex]
    setPopupMessage(`${title}: ${message}`)
  }

  const closePopup = () => {
    setPopupMessage(null)
  }

  const handleBasketClick = (title: string) => {
    if (pumpkinTimerRef.current !== null) {
      window.clearTimeout(pumpkinTimerRef.current)
    }

    const sequence = Date.now()
    setActivePumpkin({ title, sequence })

    pumpkinTimerRef.current = window.setTimeout(() => {
      setActivePumpkin(null)
      pumpkinTimerRef.current = null
    }, 1100)
  }

  return (
    <div className="additional-wrapper">
      <div className="additional-header">
        <img src={header} alt="Peklo header" />
      </div>
      
      <div style={{
        fontFamily: 'Inter',
        fontWeight: 800,
        fontSize: 40,
        color: '#F9A4DF',
        marginLeft: '75px',
        marginTop: '75px'
      }}>
        Хочеш підвищити рівень пекельного задоволення? Безсовісний!<br/> Обирай додаткові опції зі списку
      </div>

      <section className={`scream-stage ${jawOpen ? "open" : ""}`} style={{ overflow: 'hidden' }}>
        <img className="jaw jaw--upper" src={skelet} alt="Upper skull jaw" />
        <img className="jaw jaw--lower" src={skelet} alt="Lower skull jaw" />
      </section>

      <section ref={optionsRef} className={`options-grid ${jawOpen ? "revealed" : ""}`}>
        {optionsContent.map((option) => (
          <article
            key={option.title}
            style={{ margin: option.margin, padding: option.padding }}
          //   className="option-card"
          >
            {/* <h3>{option.title}</h3> */}
            <div className="icons-row">
              <p className="icons-row__message" style={{ color: option.color }}>{option.body}</p>
              <div className="icons-row__actions">
                {option.icons.map((icon, index) => {
                  const isVomittingIcon = icon === vomitting
                  const isBasketIcon = icon === basketATB

                  const handleIconClick = () => {
                    if (isVomittingIcon) {
                      handleVomittingClick(option.title)
                    } else if (isBasketIcon) {
                      handleBasketClick(option.title)
                    }
                  }

                  const label = isVomittingIcon
                    ? "Unleash the gross popup"
                    : isBasketIcon
                      ? "Drop a cursed pumpkin"
                      : "Option icon"

                  return (
                    <button
                      type="button"
                      key={`${option.title}-${index}`}
                      className={`icon-button${isVomittingIcon ? " icon-button--vomit" : ""}${isBasketIcon ? " icon-button--basket" : ""}`}
                      onClick={handleIconClick}
                      aria-label={label}
                    >
                      <img src={icon} alt="" aria-hidden="true" />
                      {isBasketIcon && (
                        <span
                          key={activePumpkin?.title === option.title ? activePumpkin.sequence : "idle"}
                          className={`pumpkin${activePumpkin?.title === option.title ? " pumpkin--active" : ""}`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section ref={closingRef} className={`closing-stage ${closingVisible ? "visible" : ""}`} style={{ overflow: 'hidden' }}>
        <img src={skelet} alt="Closing jaw scream" />
      </section>

      {popupMessage && (
        <div className="vomit-popup" role="alertdialog" aria-modal="true" aria-live="assertive" onClick={closePopup}>
          <div className="vomit-popup__content" onClick={(event) => event.stopPropagation()}>
            <h4>Слизьке сповіщення</h4>
            <p>{popupMessage}</p>
            <button type="button" className="vomit-popup__close" onClick={closePopup}>
              Зняти прокляття
            </button>
          </div>
        </div>
      )}

      <div style={{
        background: '#27E030',
        color: '#fff',
        whiteSpace: 'pre-line',
        width: 'fit-content',
        margin: '0 auto',
        marginBottom: '30px'
      }}>
        <span style={{ fontWeight: 800, cursor: 'pointer' }} onClick={() => {
            window.location.href = '/cart'
        }}>додати до пакєта</span>
        {footerText}
      </div>
      <audio ref={audioRef} src={screamerAudio} preload="auto" />
    </div>
  )
}

export default AdditionalOptionsPage
