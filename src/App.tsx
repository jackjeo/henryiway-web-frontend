import { Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const OrgChart = lazy(() => import('./pages/OrgChart'))
const Regulations = lazy(() => import('./pages/Regulations'))
const Questionnaire = lazy(() => import('./pages/Questionnaire'))
const Tasks = lazy(() => import('./pages/Tasks'))
const Reports = lazy(() => import('./pages/Reports'))
const Discussions = lazy(() => import('./pages/Discussions'))

function Loading() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/org" element={<OrgChart />} />
          <Route path="/regulations" element={<Regulations />} />
          <Route path="/questionnaire" element={<Questionnaire />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/discussions" element={<Discussions />} />
        </Route>
        <Route path="/" element={<Login />} />
      </Routes>
    </Suspense>
  )
}