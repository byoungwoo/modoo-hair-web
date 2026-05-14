import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { GenderSelectPage } from './pages/GenderSelectPage'
import { StyleFeedPage } from './pages/StyleFeedPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GenderSelectPage />} />
        <Route path="/styles" element={<StyleFeedPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
