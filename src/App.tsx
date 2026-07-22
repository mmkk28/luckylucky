import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout/Layout'
import { PersonaPickerPage } from './pages/PersonaPickerPage'
import { CategoryPickerPage } from './pages/CategoryPickerPage'
import { QuestionPickerPage } from './pages/QuestionPickerPage'
import { ModePickerPage } from './pages/ModePickerPage'
import { DrawPage } from './pages/DrawPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<PersonaPickerPage />} />
          <Route path=":personaId" element={<CategoryPickerPage />} />
          <Route path=":personaId/:categoryId" element={<QuestionPickerPage />} />
          <Route path=":personaId/:categoryId/:questionIndex" element={<ModePickerPage />} />
          <Route path=":personaId/:categoryId/:questionIndex/:mode" element={<DrawPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
