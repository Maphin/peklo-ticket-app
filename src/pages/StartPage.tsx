import React, { useState } from 'react'
import tv from '../assets/tv.jpg'
import skeleton from '../assets/skeleton.jpg'
import { useNavigate } from 'react-router'

const StartPage: React.FC = () => {
    const navigate = useNavigate();
    const [showCenterImage, setShowCenterImage] = useState(false)

  const handleRedirect = (url: string) => {
    navigate(url)
  }

  return (
    <div
      style={{
        position: 'relative',
        backgroundImage: `url(${tv})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
      }}
    >
      <div className="hotspot hotspot-left-top">
        <span
          className="label left-label"
        >
          Хочу на море
        </span>
      </div>

      <div 
        className="hotspot hotspot-right-top" 
        onMouseEnter={() => setShowCenterImage(true)}
        onMouseLeave={() => setShowCenterImage(false)}>
        <span
          className="label right-label"
          onClick={() => handleRedirect('/password')}
        >
          Хочу олкеп в итйівУ
        </span>
      </div>

      <div className="hotspot hotspot-center">
        <span
          className="label center-label"
        >
          Шось хотів?
        </span>
      </div>

      <div className="hotspot hotspot-right-bottom">
        <span
          className="label bottom-label"
        >
          Хочу спати
        </span>
      </div>

      {showCenterImage && (
        <img
          src={skeleton}
          alt="center"
          className="center-image"
        />
      )}

      <style>{`
        .hotspot {
          position: absolute;
          width: 300px;
          height: 100px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hotspot-left-top {
          top: 100px;
          left: 250px;
        }

        .hotspot-right-top {
          top: 10%;
          right: 14%;
        }

        .hotspot-center {
          position: absolute;
          top: 45%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        .hotspot-center:hover {
            width: 20%;
            height: 30%;
            background: #000;
        }

        .hotspot-right-bottom {
          bottom: 100px;
          right: 250px;
        }

        .label {
          opacity: 0;
          font-size: 48px;
          font-weight: 500;
          letter-spacing: 1px;
          user-select: none;
        }

        .hotspot:hover .label {
          opacity: 1;
          transform: translateY(0);
        }

        .left-label:hover {
            color: #27E030;
        }
        .right-label:hover {
            color: #FF0000;
        }
        .bottom-label:hover {
            color: #27E030;
        }
        .center-label:hover {
            color: #27E030;
        }

        .center-image {
          position: absolute;
          top: 40%;
          left: 50%;
          transform: translate(-50%, -40%);
          max-width: 100%;
          max-height: 40%;
          opacity: 0;
          animation: fadeIn 0.05s ease-in forwards;
          border-radius: 8px;
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}
      </style>
    </div>
  )
}

export default StartPage
