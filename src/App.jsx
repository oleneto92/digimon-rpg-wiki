import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import WaterSpaceTodayPage from './pages/WaterSpaceTodayPage.jsx'

// Every route is nested inside <Layout>, so every page gets the header
// and the footer disclaimer.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/water-space" element={<WaterSpaceTodayPage />} />
      </Route>
    </Routes>
  )
}

export default App
