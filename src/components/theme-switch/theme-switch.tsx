import { useTheme } from 'better-themes'
import { Laptop, Moon, Sun } from 'lucide-react'

type ThemeMode = 'light' | 'dark' | 'system'

export const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme()

  const activeTheme: ThemeMode = (theme ?? 'system') as ThemeMode

  const getNextTheme = (): ThemeMode => {
    switch (activeTheme) {
      case 'light': {
        return 'dark'
      }
      case 'dark': {
        return 'system'
      }
      default: {
        return 'light'
      }
    }
  }

  const getCurrentIcon = () => {
    switch (activeTheme) {
      case 'light': {
        return <Sun className='size-5' aria-hidden='true' />
      }
      case 'dark': {
        return <Moon className='size-5' aria-hidden='true' />
      }
      default: {
        return <Laptop className='size-5' aria-hidden='true' />
      }
    }
  }

  return (
    <button
      onClick={() => setTheme(getNextTheme())}
      aria-label={`Theme switcher, current mode: ${activeTheme}`}
      className='fixed right-4 top-4 rounded-lg border p-2 transition-colors duration-200 hover:bg-accent hover:text-accent-foreground md:right-8 md:top-8'
      title={`Current theme: ${activeTheme}. Click to switch to ${getNextTheme()}`}
    >
      {getCurrentIcon()}
    </button>
  )
}
