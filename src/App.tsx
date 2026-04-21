import './App.css'
import { Routes, Route } from 'react-router-dom'
import { LoginPage } from './pages/LoginPage'
import { HomePage } from './pages/HomePage'
import { FormPage } from './pages/FormPage'
import { EmpresasPage } from './pages/EmpresasPage'
import { WhitelistPage } from './pages/WhitelistPage'
import { RegisterUserPage } from './pages/RegisterUserPage'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/accesos" element={<FormPage />} />
      <Route path="/empresas" element={<EmpresasPage />} />
      <Route path="/whitelist" element={<WhitelistPage />} />
      <Route path="/register-user" element={<RegisterUserPage />} />
    </Routes>
  )
}

export default App
