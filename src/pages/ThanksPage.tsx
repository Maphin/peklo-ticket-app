import thanksBG from "../assets/thanks_bg.png"
import close from '../assets/close.png'

const ThanksPage: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        minWidth: "100vw",
        overflow: "hidden",
        backgroundColor: "#000",
        backgroundImage: `url(${thanksBG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        padding: "60px 80px"
      }}
    >
      <div style={{ maxWidth: "70%", lineHeight: 1.1 }}>
        <div style={{ fontSize: "38px", fontWeight: 700, color: "#f2575a" }}>
          дякуємо за <span style={{ color: "#67f5ff", fontSize: "46px" }}>вибір</span>{" "}
          <span style={{ color: "#f5f4ff", fontSize: "58px", fontWeight: 800 }}>канешно...</span>
        </div>
        <div style={{ marginTop: "18px", color: "#ffd94d", fontSize: "32px", fontWeight: 600 }}>
          але не від всього серця
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 5,
          position: "absolute",
          top: "18px",
          right: "26px",
          fontSize: "13px",
          color: "#dcdcdc",
          textAlign: "right",
          lineHeight: 1.4,
          letterSpacing: "0.04em",
          cursor: 'pointer'
        }}
      >
        закрити не можна,<br />забагато хочеш
        <img src={close} alt="close icon" height={30} width={30}/>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "48px",
          width: "320px",
          height: "88px",
          borderRadius: "60px",
          background: "#39ff35",
          boxShadow: "0 0 26px rgba(0, 255, 0, 0.45)",
          color: "#f4a742",
          fontWeight: 700,
          fontSize: "18px",
          textTransform: "lowercase",
          letterSpacing: "0.02em",
        }}
        onClick={() => {
            window.location.href = '/additional-options'
        }}
      >
        обрати додаткові пекельні насолоди
      </div>
    </div>
  )
}

export default ThanksPage
