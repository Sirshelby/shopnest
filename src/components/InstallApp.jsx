import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

// Shows "Install the app" when the browser says TheShopNest can be added to the home screen.
export default function InstallApp() {
  const [prompt, setPrompt] = useState(null)
  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setPrompt(e) }
    const onInstalled = () => setPrompt(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled) }
  }, [])
  if (!prompt) return null
  return (
    <button onClick={async () => { prompt.prompt(); await prompt.userChoice; setPrompt(null) }} className="btn mt-4 bg-accent-600 text-white hover:bg-accent-700">
      <Download className="size-4" /> Install the app
    </button>
  )
}
