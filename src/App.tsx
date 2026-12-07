import { useEffect, useState } from 'react'
import faviconUrl from './assets/favicon.png'
import LoginPage from './LoginPage'
import VerifyPage from './VerifyPage'

const VERIFY_ROUTE = /^#\/verify\/([^/?#]+)/

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')

    if (favicon) {
      favicon.href = faviconUrl
      favicon.type = 'image/png'
    }

    document.title = 'Arbrit Certificates'
  }, [])

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const verifyMatch = VERIFY_ROUTE.exec(hash)

  if (verifyMatch) {
    return <VerifyPage code={decodeURIComponent(verifyMatch[1])} />
  }

  return <LoginPage />
}

export default App
