import { Hero } from './components/Hero'
import { Snapshot } from './components/Snapshot'
import { CareerArc } from './components/CareerArc'
import { SelectedWork } from './components/SelectedWork'
import { CurrentFocus } from './components/CurrentFocus'
import { Credentials } from './components/Credentials'
import { Contact } from './components/Contact'
import { LanguageProvider } from './i18n/LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
      <div className="site-shell" id="top">
        <Hero />
        <main>
          <Snapshot />
          <CareerArc />
          <SelectedWork />
          <CurrentFocus />
          <Credentials />
          <Contact />
        </main>
        <footer className="site-footer">
          <div className="site-footer__inner">
            © {new Date().getFullYear()} Stein Park
          </div>
        </footer>
      </div>
    </LanguageProvider>
  )
}
