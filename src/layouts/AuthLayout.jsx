import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/providers/ThemeProvider'

export default function AuthLayout({ children }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Theme toggle */}
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-md text-foreground hover:bg-surface-100 dark:hover:bg-surface-700"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-brand-600">EMS</h1>
          <h2 className="mt-2 text-lg text-foreground">Employee Management System</h2>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-background py-8 px-4 shadow-lg border border-border sm:rounded-lg sm:px-10">
          {children}
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-surface-500">
          Streamline your employee management with our comprehensive platform
        </p>
      </div>
    </div>
  )
}
