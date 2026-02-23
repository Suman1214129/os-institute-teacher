'use client'

import { memo, useState, useEffect } from 'react'
import { useDarkMode } from '@/contexts/DarkModeContext'
import Link from 'next/link'
import '@/assets/css/dashboard/admin.css'

function TeacherDashboard() {
  const { isDarkMode } = useDarkMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className={`px-2 py-1 text-xs font-medium rounded-full ${
              mounted && isDarkMode ? 'bg-green-500/10 text-green-400' : 'bg-green-50 text-green-700'
            }`} suppressHydrationWarning>
              Active
            </div>
            <h1 className={`text-xl sm:text-2xl font-bold ${
              mounted && isDarkMode ? 'text-zinc-100' : 'text-gray-900'
            }`} suppressHydrationWarning>
              Teacher Dashboard
            </h1>
          </div>
          <p className={`text-sm mt-1 ${
            mounted && isDarkMode ? 'text-zinc-400' : 'text-gray-500'
          }`} suppressHydrationWarning>
            Welcome back! Here's your overview and recent activities
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
            mounted && isDarkMode 
              ? 'border-zinc-700 text-zinc-300 hover:bg-zinc-800/50' 
              : 'border-gray-200 text-gray-700 hover:bg-gray-50'
          }`} suppressHydrationWarning>
            <i className="ph ph-download-simple mr-1.5" />
            Export
          </button>
          <button className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
            mounted && isDarkMode 
              ? 'border-zinc-700 text-zinc-300 hover:bg-zinc-800/50' 
              : 'border-gray-200 text-gray-700 hover:bg-gray-50'
          }`} suppressHydrationWarning>
            <i className="ph ph-funnel mr-1.5" />
            Filter
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat-item">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="128" cy="128" r="120" fill="#ECE1D1"></circle>
              <g transform="translate(128,128) scale(0.7) translate(-128,-128)">
                <path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z" fill="#8B7355"></path>
              </g>
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-title">My Students</div>
            <div className="stat-value">156</div>
            <span className="stat-extra stat-extra-green">4 classes • 3 subjects</span>
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="128" cy="128" r="120" fill="#CFE8E2"></circle>
              <g transform="translate(128,128) scale(0.7) translate(-128,-128)">
                <path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm-32,96a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,128Zm0,32a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,160Z" fill="#242929"></path>
              </g>
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-title">Exams & Tests</div>
            <div className="stat-value">12</div>
            <span className="stat-extra stat-extra-green">3 upcoming • 9 completed</span>
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="128" cy="128" r="120" fill="#E8E7D5"></circle>
              <g transform="translate(128,128) scale(0.7) translate(-128,-128)">
                <path d="M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z" fill="#434027"></path>
              </g>
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-title">Projects</div>
            <div className="stat-value">8</div>
            <span className="stat-extra stat-extra-green">5 active • 3 pending</span>
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="128" cy="128" r="120" fill="#F4ECE6"></circle>
              <g transform="translate(128,128) scale(0.7) translate(-128,-128)">
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z" fill="#89694A"></path>
              </g>
            </svg>
          </div>
          <div className="stat-content">
            <div className="stat-title">Performance</div>
            <div className="stat-value">85%</div>
            <span className="stat-extra stat-extra-green">+5% from last month</span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Classes */}
        <div className={`rounded-xl border p-6 ${
          mounted && isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-gray-200'
        }`} suppressHydrationWarning>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-lg font-semibold ${
              mounted && isDarkMode ? 'text-zinc-100' : 'text-[#1a1a1a]'
            }`} suppressHydrationWarning>
              My Classes
            </h2>
            <Link href="/dashboard/teacher/students" className={`text-sm font-medium ${
              mounted && isDarkMode ? 'text-zinc-400 hover:text-zinc-300' : 'text-gray-600 hover:text-gray-900'
            }`} suppressHydrationWarning>
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {['Grade 10A', 'Grade 11B', 'Grade 12A', 'Grade 9B'].map((cls) => (
              <div key={cls} className={`p-4 rounded-lg border ${
                mounted && isDarkMode ? 'bg-zinc-800/50 border-zinc-700' : 'bg-gray-50 border-gray-200'
              }`} suppressHydrationWarning>
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`font-medium ${
                      mounted && isDarkMode ? 'text-zinc-200' : 'text-gray-900'
                    }`} suppressHydrationWarning>{cls}</div>
                    <div className={`text-sm ${
                      mounted && isDarkMode ? 'text-zinc-400' : 'text-gray-500'
                    }`} suppressHydrationWarning>40 students</div>
                  </div>
                  <div className={`text-sm font-medium ${
                    mounted && isDarkMode ? 'text-zinc-400' : 'text-gray-600'
                  }`} suppressHydrationWarning>Mathematics</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tests */}
        <div className={`rounded-xl border p-6 ${
          mounted && isDarkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-gray-200'
        }`} suppressHydrationWarning>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-lg font-semibold ${
              mounted && isDarkMode ? 'text-zinc-100' : 'text-[#1a1a1a]'
            }`} suppressHydrationWarning>
              Upcoming Tests
            </h2>
            <Link href="/dashboard/teacher/exams" className={`text-sm font-medium ${
              mounted && isDarkMode ? 'text-zinc-400 hover:text-zinc-300' : 'text-gray-600 hover:text-gray-900'
            }`} suppressHydrationWarning>
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Mid-term Exam', date: 'Jan 25, 2025', class: 'Grade 10A' },
              { name: 'Unit Test 3', date: 'Jan 28, 2025', class: 'Grade 11B' },
              { name: 'Final Exam', date: 'Feb 5, 2025', class: 'Grade 12A' }
            ].map((test) => (
              <div key={test.name} className={`p-4 rounded-lg border ${
                mounted && isDarkMode ? 'bg-zinc-800/50 border-zinc-700' : 'bg-gray-50 border-gray-200'
              }`} suppressHydrationWarning>
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`font-medium ${
                      mounted && isDarkMode ? 'text-zinc-200' : 'text-gray-900'
                    }`} suppressHydrationWarning>{test.name}</div>
                    <div className={`text-sm ${
                      mounted && isDarkMode ? 'text-zinc-400' : 'text-gray-500'
                    }`} suppressHydrationWarning>{test.class}</div>
                  </div>
                  <div className={`text-sm font-medium ${
                    mounted && isDarkMode ? 'text-zinc-400' : 'text-gray-600'
                  }`} suppressHydrationWarning>{test.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(TeacherDashboard)