import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import StartPage from './pages/StartPage';
import PasswordPage from './pages/PasswordPage';
import OlegPage from './pages/OlegPage';
import PasswordEnterPage from './pages/PasswordEnterPage';
import MainPage from './pages/MainPage';
import LoginPage from './pages/LoginPage';
import LoginNoramlPage from './pages/LoginNormalPage';
import LoginBaldPage from './pages/LoginBaldPage';
import LoggedInPage from './pages/LoggedInPage';
import TicketShopPage from './pages/TicketShopPage';
import ZonePage from './pages/ZonePage';
import AdditionalOptionsPage from './pages/AdditionalOptionsPage';
import CartPage from './pages/CartPage';
import ThanksPage from './pages/ThanksPage';

const App: React.FC = () => {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartPage />} />
      </Routes>
      <Routes>
        <Route path="/password" element={<PasswordPage />} />
      </Routes>
      <Routes>
        <Route path="/password-enter" element={<PasswordEnterPage />} />
      </Routes>
      <Routes>
        <Route path="/oleg" element={<OlegPage />} />
      </Routes>
      <Routes>
        <Route path="/main" element={<MainPage />} />
      </Routes>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <Routes>
        <Route path="/login-bald" element={<LoginBaldPage />} />
      </Routes>
      <Routes>
        <Route path="/login-normally" element={<LoginNoramlPage />} />
      </Routes>
      <Routes>
        <Route path="/logged-in" element={<LoggedInPage />} />
      </Routes>
      <Routes>
        <Route path="/ticket-shop" element={<TicketShopPage />} />
      </Routes>
      <Routes>
        <Route path="/zone" element={<ZonePage />} />
      </Routes>
      <Routes>
        <Route path="/thanks" element={<ThanksPage />} />
      </Routes>
      <Routes>
        <Route path="/additional-options" element={<AdditionalOptionsPage />} />
      </Routes>
      <Routes>
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
