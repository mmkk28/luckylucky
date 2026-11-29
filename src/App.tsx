import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { NeutralLayout } from './components/NeutralLayout/NeutralLayout'
import { Layout } from './components/Layout/Layout'
import { LandingPage } from './pages/LandingPage'
import { AboutPage } from './pages/AboutPage'
import { PersonaPickerPage } from './pages/PersonaPickerPage'
import { CategoryPickerPage } from './pages/CategoryPickerPage'
import { QuestionPickerPage } from './pages/QuestionPickerPage'
import { ModePickerPage } from './pages/ModePickerPage'
import { DrawPage } from './pages/DrawPage'
import { SamplePersonaPage } from './pages/SamplePersonaPage'
import { SampleQuestionPage } from './pages/SampleQuestionPage'
import { SampleDrawPage } from './pages/SampleDrawPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<NeutralLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>

        <Route path="read" element={<Layout />}>
          <Route index element={<PersonaPickerPage />} />
          <Route path=":personaId" element={<CategoryPickerPage />} />
          <Route path=":personaId/:categoryId" element={<QuestionPickerPage />} />
          <Route path=":personaId/:categoryId/:questionIndex" element={<ModePickerPage />} />
          <Route path=":personaId/:categoryId/:questionIndex/:mode" element={<DrawPage />} />
        </Route>

        <Route path="sample" element={<Layout isSample />}>
          <Route index element={<SamplePersonaPage />} />
          <Route path=":personaId" element={<SampleQuestionPage />} />
          <Route path=":personaId/:questionIndex" element={<SampleDrawPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
