import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import Contact from './pages/Contact'

export default function App() {
  return (
    <Layout>
      <Home />
      <About />
      <Projects />
      <Resume />
      <Contact />
    </Layout>
  )
}