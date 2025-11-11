import React from 'react'
import './PekloTicket.css'
import familyBG from '../assets/family-bg.png' // change if your path differs
import managerAvatar from '../assets/manager-avatar.png'
import basketATB from '../assets/basket-atb.png'
import faceVomiting from '../assets/face-vomiting.png'
import headerPeklo from '../assets/header-peklo.png'
import bookATicketHand from '../assets/book-a-ticket-hand.png'
import witch from '../assets/witch.png'

const PekloTicket: React.FC = () => {
  return (
    <div className="peklo-wrapper">
      {/* Top title pill */}
      <div className="peklo-title">
        <img
          className="header-glow"
          src={headerPeklo}
          alt="peklo ticket"
          style={{
            zIndex: 5
          }}
        />
      </div>
      <img src={witch} alt="witch" style={{
        position: 'absolute',
        width: '15%',
        zIndex: 1
      }} />

      {/* Top-right icons */}
      <div className="icons">
        <span className="icon">
          <img src={basketATB} alt="basket" />
        </span>
        <span className="icon">
          <img src={faceVomiting} alt="face vomiting" />
        </span>
      </div>

      {/* Center image */}
      <img className="family" src={familyBG} alt="creepy family" />

      {/* Copy blocks */}
      <div className="copy copy-1" style={{ marginTop: '10px' }}>
        Не знаєш що подарувати другу на день народження?
      </div>

      <div className="copy copy-2" style={{ marginTop: '10px' }}>
        Думаєш над тим, як привітати свого проджект менеджера?
      </div>

      <div className="copy copy-3" style={{ marginTop: '10px' }}>
        <span className="spaced">
          Х о ч е ш  м а т и  в п е в н е н і с т ь  в
          <br />
          з а в т р а ш н ь о м у  д н і?
        </span>
      </div>

      <div className="copy copy-4">
        <span className="alert" style={{ marginTop: '100px' }}>Забронюй місце в пеклі вже сьогодні!</span>
      </div>

      <div className="copy copy-5">
        <span className="script">Не чекай до завтра, обирай просто зараз!</span>
      </div>

      {/* Manager badge (Duся) */}
      <div className="manager">
        <div className="avatar">
          <img src={managerAvatar} alt="avatar" style={{ borderRadius: '50px' }} />
        </div>
        <div className="mgr-text">На звʼязку ваш менеджер Дуся</div>
      </div>

      {/* Floating hands (simple blocks you can swap to PNG hands later) */}
      {/* <div className="hand hand-left" /> */}
    <div className="hand hand-right"/>

      {/* CTA */}
      {/* <div to="/login"> */}
        <img
          className="book-hand"
          src={bookATicketHand}
          alt="book a ticket button"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            window.location.href = '/login'
          }}
        />
      {/* </Link> */}
    </div>
  )
}

export default PekloTicket
