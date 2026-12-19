export type ThemePreference = 'light' | 'dark'

export function useTheme() {
  const isDark = useState<boolean>('theme-is-dark', () => false)

  const applyTheme = (dark: boolean) => {
    isDark.value = dark
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
    } catch (error) {
      console.warn('Theme preference could not be saved.', error)
    }
  }

  const toggleTheme = () => applyTheme(!isDark.value)

  onMounted(() => {
    let savedTheme: ThemePreference | null = null
    try {
      const storedTheme = localStorage.getItem('portfolio-theme')
      if (storedTheme === 'dark' || storedTheme === 'light') savedTheme = storedTheme
    } catch (error) {
      console.warn('Theme preference could not be read.', error)
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    isDark.value = savedTheme ? savedTheme === 'dark' : prefersDark
    document.documentElement.classList.toggle('dark', isDark.value)
  })

  return { isDark, toggleTheme }
}
