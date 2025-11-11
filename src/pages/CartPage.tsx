import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import header from "../assets/header-peklo.png"
import goast from "../assets/goast.png"

const CartPage: React.FC = () => {
  const [ghostActive, setGhostActive] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = window.setTimeout(() => setGhostActive(true), 3000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#030303",
        color: "#fff",
        overflowX: "hidden",
        fontFamily: "'Montserrat', system-ui, sans-serif"
      }}
    >
      <div
        style={{
          position: "fixed",
          top: "2%",
          display: "flex",
          justifyContent: "flex-start",
          padding: "16px 32px 0",
          zIndex: 5
        }}
      >
        <img src={header} alt="Peklo header" />
      </div>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: "50%",
          transform: ghostActive
            ? "translate(-50%, calc(50vh - 240px))"
            : "translate(-50%, -180px)",
          transition: "transform 1.8s cubic-bezier(0.25, 0.85, 0.45, 1.2), opacity 0.6s ease-in",
          opacity: ghostActive ? 1 : 0,
          pointerEvents: "none",
          zIndex: 6,
          filter: "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.45))"
        }}
      >
        <img
          src={goast}
          alt="Falling ghost"
          style={{
            width: "1000px",
            height: "auto",
            display: "block"
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          fontFamily: "Lobster",
          fontSize: "20px",
          top: "15%",
          left: "2%",
          fontWeight: 700
        }}
      >
        <div>
          Упс .... пакєт був бракований і всі твої покупки загубились...
        </div>
        <div>Бо недарма люди кажуть:</div>
      </div>
      <button
        type="button"
        onClick={() => navigate("/")}
        style={{
          position: "fixed",
          bottom: ghostActive ? "13%" : "-220px",
          right: ghostActive ? "9%" : "-360px",
          transform: ghostActive ? "rotate(-7deg) scale(1.05)" : "rotate(33deg) scale(0.6)",
          transition: "all 1s cubic-bezier(0.72, -0.21, 0.16, 1.4)",
          background:
            "repeating-conic-gradient(from 45deg, #ff00f7 0% 10%, #15ff00 10% 20%, #ffe600 20% 30%)",
          color: "#120014",
          fontFamily: "'Comic Sans MS', cursive",
          fontSize: "26px",
          fontWeight: 900,
          border: "9px dashed #000",
          borderRadius: "46px 4px 58px 12px / 28px 44px 12px 60px",
          padding: "24px 52px",
          boxShadow:
            "0 0 0 6px rgba(255, 0, 255, 0.8), 0 0 40px rgba(255, 255, 0, 0.8), 0 30px 50px rgba(0, 0, 0, 0.7)",
          textTransform: "uppercase",
          textDecoration: "underline wavy #ff0000",
          letterSpacing: "0.28em",
          cursor: "pointer",
          zIndex: 8,
          filter: "contrast(240%) saturate(360%) hue-rotate(20deg)",
          textShadow: "2px 2px 0 #00fffb, -2px -2px 0 #ff9000"
        }}
      >
        ← назад ДО КОШМАРІВ
      </button>
    </div>
  )
}

export default CartPage
