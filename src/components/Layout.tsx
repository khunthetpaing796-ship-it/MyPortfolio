import Navbar from './Navbar'
import Footer from './Footer'
import ScrollProgress from './ScrollProgress'
import AnimatedBackground from './AnimatedBackground'
import type { ReactNode } from 'react'
// import ScrollToTop from './ScrollToTop' // ⛔ no longer needed without routes

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen relative text-slate-800 transition-colors duration-300 dark:text-slate-200">
      <AnimatedBackground />
      <ScrollProgress />
      {/* <ScrollToTop /> */}

      <Navbar />

      {/* no key/animation reset — the page is now one continuous scroll */}
      <main>
        {children}
      </main>

      <Footer />
    </div>
  )
}