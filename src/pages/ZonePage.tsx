import { useState, type CSSProperties } from 'react'
import heading from '../assets/zone/Heading.png'
import leftZone from '../assets/zone/left.jpg'
import rightZone from '../assets/zone/right.jpg'
import centerZone from '../assets/zone/center.jpg'
import bottomZone from '../assets/zone/bottom.jpg'
import bg from '../assets/zone/bg.jpg'
import mainStage from '../assets/zone/main-stage.png'

type HoverId = 'left' | 'center' | 'right' | 'bottom' | 'main' | null

const ZonePage: React.FC = () => {
  const [hovered, setHovered] = useState<HoverId>(null)

  // NEW: modal state
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [chosenLabel, setChosenLabel] = useState<string>('')
  const [buttonEscapeCount, setButtonEscapeCount] = useState(0)
  const [buttonPosition, setButtonPosition] = useState<{ top: string; left: string }>({ top: 'auto', left: 'auto' })
  const [buttonAbsolute, setButtonAbsolute] = useState(false)

  // NEW: styles for modal (didn't change any of your existing styles)
  const overlayStyle: CSSProperties = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  }

  const modalStyle: CSSProperties = {
    background: '#FBFF00',
    color: '#FFB253',
    borderRadius: 16,
    boxShadow: '0 20px 60px rgba(0,0,0,0.55)',
    padding: '28px 32px',
    maxWidth: 640,
    width: '90%',
    lineHeight: 1.35,
    fontSize: 18,
    textAlign: 'center',
  }

  const modalBtnBase: CSSProperties = {
    marginTop: 16,
    padding: '10px 16px',
    borderRadius: 10,
    border: 'none',
    background: '#FFB253',
    color: '#000',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  }

  // helper to open modal
  const openConfirm = (label: string) => {
    setChosenLabel(label)
    setButtonEscapeCount(0)
    setButtonPosition({ top: 'auto', left: 'auto' })
    setButtonAbsolute(false)
    setConfirmOpen(true)
  }

  // === your original styles below (unchanged) ===
  const containerStyle: CSSProperties = {
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#000',
    backgroundImage: `linear-gradient(rgba(0,0,0,0.82), rgba(0,0,0,0.92)), url(${bg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
    padding: '20px'
  }

  const topRowStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    marginBottom: '30px',
    marginLeft: '20px',
    gap: '20px'
  }

  const columnStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '16px',
    lineHeight: 1.4
  }

  const pricingTitleStyle: CSSProperties = {
    position: 'absolute',
    left: '7%',
    color: '#5C5C5C',
    fontWeight: 700
  }

  const stageWrapperStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    margin: '20px 0'
  }

  const stageImageStyle: CSSProperties = {
    width: '100%',
    maxWidth: '1000px',
    height: 'auto'
  }

  const layoutStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    margin: '0 auto',
    padding: '0 20px',
    gap: '100px'
  }

  const cardBase: CSSProperties = {
    position: 'relative',
    overflow: 'visible',
  }

  const verticalCardStyle: CSSProperties = {
    ...cardBase,
    width: '400px',
    height: '420px'
  }

  const centerCardStyle: CSSProperties = {
    ...cardBase,
    width: '800px',
    height: '420px'
  }

  const bottomCardStyle: CSSProperties = {
    ...cardBase,
    width: '1000px',
    height: '130px',
    margin: '40px auto 0',
    textAlign: 'center',
  }

  const imageStyle: CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    borderRadius: 6
  }

  const leftImageStyle: CSSProperties = {
    ...imageStyle,
    transform: 'rotate(-90deg) scale(1.1)',
    transformOrigin: 'center'
  }

  const rightImageStyle: CSSProperties = {
    ...imageStyle,
    transform: 'rotate(90deg) scale(1.1)',
    transformOrigin: 'center'
  }

  const verticalLabelBase: CSSProperties = {
    position: 'absolute',
    left: '70%',
    top: '50%',
    transform: 'rotate(-90deg) translateX(-50%)',
    transformOrigin: 'left top',
    textTransform: 'uppercase',
    fontSize: '20px',
    color: '#fff',
    backgroundColor: 'transparent',
    width: '100%'
  }

  const rightVerticalLabel: CSSProperties = {
    ...verticalLabelBase,
    left: 'auto',
    top: '150%',
    right: '75%',
    transform: 'rotate(90deg) translateX(-50%)',
    transformOrigin: 'right top'
  }

  const centerLabelStyle: CSSProperties = {
    position: 'absolute',
    bottom: '50%',
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: '30px',
    color: '#4800ff',
    textTransform: 'uppercase',
    fontWeight: 800
  }

  const bottomLabelStyle: CSSProperties = {
    position: 'absolute',
    top: '30%',
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: '26px',
    color: '#ff3030',
    textTransform: 'uppercase',
    fontWeight: 700
  }

  const popupStyle = (w = '120%', h = '80%'): CSSProperties => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: w,
    minHeight: h,
    background: '#FBFF00',
    color: '#FFB253',
    borderRadius: 16,
    boxShadow: '0 20px 60px rgba(0,0,0,0.55)',
    padding: '28px 32px',
    zIndex: 5,
    lineHeight: 1.35,
    fontSize: 18,
  })

  const closeModal = () => {
    setConfirmOpen(false)
    window.location.href = '/thanks'
  }

  const moveButtonRandomly = () => {
    const randomTop = `${Math.floor(Math.random() * 60) + 30}%`
    const randomLeft = `${Math.floor(Math.random() * 60) + 20}%`
    setButtonPosition({ top: randomTop, left: randomLeft })
    setButtonAbsolute(true)
  }

  const handleButtonMouseEnter = () => {
    if (buttonEscapeCount < 10) {
      moveButtonRandomly()
      setButtonEscapeCount((count) => count + 1)
    }
  }

  const getModalButtonStyle = (): CSSProperties => ({
    ...modalBtnBase,
    position: buttonAbsolute && buttonEscapeCount < 10 ? 'absolute' : 'relative',
    top: buttonAbsolute && buttonEscapeCount < 10 ? buttonPosition.top : 'auto',
    left: buttonAbsolute && buttonEscapeCount < 10 ? buttonPosition.left : 'auto'
  })

  return (
    <div style={containerStyle}>
      <span style={pricingTitleStyle}>Ціни</span>

      <div style={topRowStyle}>
        <div style={columnStyle}>
          <span style={{ fontFamily: 'Lobster' }}>фан зона 1 - 35 000 дубових листочків</span>
          <span>
            фан зона 2 - <span style={{ textDecoration: 'line-through', fontFamily: 'Monoton' }}>28 000</span> кришечок кока коли
          </span>
        </div>
        <img src={heading} alt="оберіть зону" style={{ height: '70px' }} />
        <div style={columnStyle}>
          <span style={{ fontFamily: 'Mistral' }}>зона будівельної сміливості - 18 000 іграшок, хеппі міл</span>
          <span style={{ fontFamily: 'Monotype Corsiva' }}>зона алкогольних коктейлів - 20 євро</span>
        </div>
      </div>

      {/* MAIN STAGE (click opens confirm) */}
      <div
        style={stageWrapperStyle}
        onMouseEnter={() => setHovered('main')}
        onMouseLeave={() => setHovered(null)}
        onClick={() => openConfirm('Головна сцена')}
      >
        <img src={mainStage} alt="Головна сцена" style={stageImageStyle} />
        {hovered === 'main' && (
          <div style={{ ...popupStyle('60%', '20%'), top: '20%' }}>
            <h3 style={{ margin: 0, fontSize: 22 }}>Що на вас очікує на головній сцені:</h3>
            <p>
              <br />Сміхопанорама з петросяном, регіной дубовіцкой, юрієм гальцевим<br /><br />
              Прослуховування пісні Петра Щура “Мамині світлиці” 24/7<br /><br />
              Анімашки під “Жу жу жу маленька бджілка” та “Черепаха аха аха”<br /><br />
              Онлайн трансляція гри што гдє кагда з борисом бурдою<br /><br />
              Караоке з Андрієм Мацевко<br /><br />
            </p>
            <p>Рекомендуємо бронювати заздалегідь: найкращі місця займають ще до початку розігріву.</p>
          </div>
        )}
      </div>

      <div style={layoutStyle}>
        {/* LEFT */}
        <div
          style={verticalCardStyle}
          onMouseEnter={() => setHovered('left')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => openConfirm('Зона коктейлів алкогольних')}
        >
          <img src={leftZone} alt="зона коктейлів алкогольних" style={leftImageStyle} />
          <div style={verticalLabelBase}>Зона коктейлів алкогольних</div>

          {hovered === 'left' && (
            <div style={popupStyle()}>
              <h3 style={{ margin: 0, fontSize: 22 }}>Зона коктейлів алкогольних</h3>
              <p>
                Тут міксують сміливі смаки та хорошу музику. Бармени готують авторські напої,
                а на великому екрані — лайв-відео зі сцени. У зоні є високі столи, chill-зона
                з м’якими пуфами та фотокуток для друзів. Вхід лише для повнолітніх.
              </p>
              <p>Рекомендуємо бронювати заздалегідь: найкращі місця займають ще до початку розігріву.</p>
            </div>
          )}
        </div>

        {/* CENTER */}
        <div
          style={centerCardStyle}
          onMouseEnter={() => setHovered('center')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => openConfirm('Фан-зона 1')}
        >
          <img src={centerZone} alt="Фан-зона 1" style={imageStyle} />
          <div style={centerLabelStyle}>Фан-зона 1</div>

          {hovered === 'center' && (
            <div style={popupStyle('110%', '85%')}>
              <h3 style={{ margin: 0, fontSize: 22 }}>Фан-зона 1</h3>
              <p>
                Серце фестивалю: максимально близько до сцени, гучно, яскраво та емоційно.
                Сюди йдуть, щоб співати хором і ловити кожен біт. Передбачені коридори для безпеки,
                вода поблизу та власні пункти мерчу.
              </p>
              <p>Якщо любиш відчувати драйв і енергію натовпу — це твоя територія.</p>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div
          style={verticalCardStyle}
          onMouseEnter={() => setHovered('right')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => openConfirm('Зона безалкогольних коктейлів')}
        >
          <img src={rightZone} alt="Зона безалкогольних коктейлів" style={rightImageStyle} />
          <div style={rightVerticalLabel}>Зона безалкогольних коктейлів</div>

          {hovered === 'right' && (
            <div style={popupStyle()}>
              <h3 style={{ margin: 0, fontSize: 22 }}>Зона безалкогольних коктейлів</h3>
              <p>
                Вітамінні мікси, лимонади, матча та холодна кава — ідеальний варіант,
                коли хочеш освіжитися та зберегти ясну голову. Легка музика, багато світла
                та місця для спілкування.
              </p>
              <p>Підійде сім’ям та всім, хто обирає чіл без градусів.</p>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM */}
      <div
        style={bottomCardStyle}
        onMouseEnter={() => setHovered('bottom')}
        onMouseLeave={() => setHovered(null)}
        onClick={() => openConfirm('Фан-зона 2')}
      >
        <img src={bottomZone} alt="Фан-зона 2" style={imageStyle} />
        <div style={bottomLabelStyle}>Фан-зона 2</div>

        {hovered === 'bottom' && (
          <div style={{ ...popupStyle('100%', '75%'), top: '0%', transform: 'translate(-50%, 0)' }}>
            <h3 style={{ margin: 0, fontSize: 22 }}>Фан-зона 2</h3>
            <p>
              Комфортний огляд сцени, більше простору та легший доступ до фудкортів.
              Ідеальна для тих, хто цінує баланс між атмосферою концерту та зручністю.
            </p>
            <p>Якщо любиш танцювати з друзями та не хвилюватися за тисняву — забирай квитки сюди.</p>
          </div>
        )}
      </div>

      {/* NEW: Confirm modal */}
      {confirmOpen && (
        <div style={overlayStyle} onClick={() => setConfirmOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            style={modalStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginTop: 0 }}>Дякуємо, що обрали зону!</h2>
            <p>
              Ви обрали: <strong>{chosenLabel}</strong>.
            </p>
            <button style={getModalButtonStyle()} onMouseEnter={handleButtonMouseEnter} onClick={closeModal}>
              Перейти далі
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ZonePage




