const LoginNoramlPage: React.FC = () => {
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
      <div style={{
        color: 'red',
        fontSize: '128px',
        marginLeft: '50px'
      }}>
        Вийди<br/> і зайди нормально!
      </div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        color: '#27E030',
        fontSize: '40px',
        cursor: 'pointer'
      }}
        onClick={() => {
          window.location.href = '/login-bald'
        }}>
        поняв
      </div>
    </div>
  )
}

export default LoginNoramlPage;