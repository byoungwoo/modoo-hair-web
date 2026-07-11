import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { DesignerDetailPage } from './pages/DesignerDetailPage'
import { DesignerListPage } from './pages/DesignerListPage'
import { StyleDetailPage } from './pages/StyleDetailPage'
import { StyleFeedPage } from './pages/StyleFeedPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StyleFeedPage />} />
        <Route path="/styles" element={<Navigate to="/" replace />} />
        <Route path="/styles/:styleId" element={<StyleDetailPage />} />
        <Route path="/styles/:styleId/designers" element={<DesignerListPage />} />
        <Route path="/designers/:designerId" element={<DesignerDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
