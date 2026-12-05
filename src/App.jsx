import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import CalculatorPage from './pages/CalculatorPage.jsx'
import DungeonListPage from './pages/DungeonListPage.jsx'
import DungeonPage from './pages/DungeonPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import WaterSpaceTodayPage from './pages/WaterSpaceTodayPage.jsx'

// Every route is nested inside <Layout>, so every page gets the header
// and the footer disclaimer.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/dungeons" element={<DungeonListPage />} />
        {/* ":id" is a URL parameter: /dungeons/waterspace gives id = "waterspace". */}
        <Route path="/dungeons/:id" element={<DungeonPage />} />
        <Route path="/water-space" element={<WaterSpaceTodayPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        {/* "*" matches any other URL. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
