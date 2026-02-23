'use client'

import { useState, useCallback, useEffect } from 'react'
import { useDarkMode } from '@/contexts/DarkModeContext'
import TeacherSidebar from './TeacherSidebar'

interface TeacherDashboardLayoutProps {
  children: React.ReactNode
}

export default function TeacherDashboardLayout({ children }: TeacherDashboardLayoutProps) {
  const [mounted, setMounted] = useState(false)
  const { isDarkMode } = useDarkMode()

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className={`min-h-screen h-full flex ${
      mounted && isDarkMode ? 'bg-zinc-900' : 'bg-[#faf8f6]'
    }`} suppressHydrationWarning>
      <TeacherSidebar />
      
      <main className="flex-1 min-h-screen overflow-y-auto ml-0 md:ml-[280px] relative">
        {children}
      </main>
    </div>
  )
}