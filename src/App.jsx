import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Registration from './pages/Registration'
import PaymentPage from './pages/PaymentPage'
import QRPayment from './pages/QRPayment'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/qr-payment" element={<QRPayment />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
