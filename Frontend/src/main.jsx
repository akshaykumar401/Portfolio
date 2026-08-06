import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './styles/index.css'
// Importing components and pages...
import App from './App.jsx'
import Home from './pages/Home.jsx'
import AllProjects from './pages/AllProjects.jsx'
import Resume from './components/sections/Resume.jsx'
import Navbar from './components/layouts/Navbar.jsx'
import Footer from './components/layouts/Footer.jsx'


gsap.registerPlugin(ScrollTrigger)
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <><Navbar /><Home /><Footer /></>,
      },
      {
        path: '/resume',
        element: <Resume />,
      },
      {
        path: '/projects',
        element: <><Navbar /><AllProjects /><Footer /></>,
      }
    ],
  },
])

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  // </StrictMode>,
)
