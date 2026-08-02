import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from '@/store/AppContext'
import { Welcome } from '@/pages/Welcome'
import { ClassesPage } from '@/pages/ClassesPage'
import { SubjectsPage } from '@/pages/SubjectsPage'
import { ChaptersPage } from '@/pages/ChaptersPage'
import { TrigonometryChapterPage } from '@/pages/TrigonometryChapterPage'
import { SubTopicPage } from '@/pages/SubTopicPage'
import { SubTopicDiagnosticPage } from '@/pages/SubTopicDiagnosticPage'
import { DeepLessonPage } from '@/pages/DeepLessonPage'
import { Diagnostic } from '@/pages/Diagnostic'
import { LearningMapPage } from '@/pages/LearningMapPage'
import { GuidedLessonPage } from '@/pages/GuidedLessonPage'
import { RetestPage } from '@/pages/RetestPage'
import { ResultsPage } from '@/pages/ResultsPage'
import { AnalyticsDashboard } from '@/pages/AnalyticsDashboard'
import { StudyPlanPage } from '@/pages/StudyPlanPage'
import { NavBar } from '@/components/layout/NavBar'

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-bg-base">
          <NavBar />
          <main>
            <Routes>
              <Route path="/" element={<Welcome />} />
              <Route path="/classes" element={<ClassesPage />} />
              <Route path="/classes/:classId" element={<SubjectsPage />} />
              <Route path="/classes/:classId/:subjectId" element={<ChaptersPage />} />
              <Route path="/trigonometry" element={<TrigonometryChapterPage />} />
              <Route path="/trigonometry/:subtopicId" element={<SubTopicPage />} />
              <Route path="/trigonometry/:subtopicId/diagnostic" element={<SubTopicDiagnosticPage />} />
              <Route path="/trigonometry/:subtopicId/lesson/:lessonId" element={<DeepLessonPage />} />
              <Route path="/trigonometry/:subtopicId/retest" element={<RetestPage />} />
              <Route path="/diagnostic" element={<Diagnostic />} />
              <Route path="/map" element={<LearningMapPage />} />
              <Route path="/lesson" element={<GuidedLessonPage />} />
              <Route path="/retest" element={<RetestPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/analytics" element={<AnalyticsDashboard />} />
              <Route path="/study-plan" element={<StudyPlanPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
