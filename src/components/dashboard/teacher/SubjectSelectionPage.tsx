'use client';

import { useState, useEffect } from 'react';
import { useDarkMode } from '@/contexts/DarkModeContext';
import { useRouter } from 'next/navigation';

export default function SubjectSelectionPage() {
  const { isDarkMode } = useDarkMode();
  const [mounted, setMounted] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [showClassPanel, setShowClassPanel] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subjects = [
    { name: 'Mathematics', classes: 4, students: 120 },
    { name: 'Physics', classes: 4, students: 120 },
    { name: 'Chemistry', classes: 4, students: 120 },
    { name: 'Biology', classes: 4, students: 90 }
  ];

  const classes = [
    { name: 'Class 11-A', time: '9:00 AM', students: 60, days: 'Mon, Wed, Fri' },
    { name: 'Class 12-A', time: '11:00 AM', students: 30, days: 'Mon, Wed, Fri' },
    { name: 'Class 12-B', time: '2:00 PM', students: 30, days: 'Mon, Wed, Fri' }
  ];

  const handleSubjectClick = (subjectName: string) => {
    setSelectedSubject(subjectName);
    setShowClassPanel(true);
  };

  const handleClassClick = () => {
    router.push('/dashboard/teacher/analytics/class');
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-zinc-950' : 'bg-[#faf8f6]'}`}>
      {/* Main Content */}
      <div className={`transition-all duration-300 ${showClassPanel ? 'mr-[50vw]' : ''}`}>
        <div className="max-w-4xl mx-auto px-8 py-6">
          {/* Header */}
          <div className="mb-4">
            <h1 className={`text-3xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Analytics
            </h1>
            <h2 className={`text-lg font-semibold mb-1 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
              Your Subject
            </h2>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              View all subject allotted in this institute
            </p>
          </div>

          {/* Subject Cards */}
          <div className="space-y-1">
            {subjects.map((subject, index) => (
              <div
                key={index}
                onClick={() => handleSubjectClick(subject.name)}
                className={`p-6 rounded-2xl border cursor-pointer transition-all duration-200 hover:shadow-md ${
                  isDarkMode 
                    ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' 
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'
                    }`}>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="24" 
                        height="24" 
                        fill="currentColor" 
                        viewBox="0 0 256 256"
                        className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                      >
                        <path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {subject.name}
                      </h3>
                      <div className="flex items-center space-x-6 mt-2">
                        <div className="flex items-center space-x-2">
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="16" 
                            height="16" 
                            fill="currentColor" 
                            viewBox="0 0 256 256"
                            className={isDarkMode ? 'text-gray-500' : 'text-gray-500'}
                          >
                            <path d="M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z"/>
                          </svg>
                          <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {subject.classes} Classes
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="16" 
                            height="16" 
                            fill="currentColor" 
                            viewBox="0 0 256 256"
                            className={isDarkMode ? 'text-gray-500' : 'text-gray-500'}
                          >
                            <path d="M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"/>
                          </svg>
                          <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {subject.students} Student
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={`${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      className="w-5 h-5"
                    >
                      <path strokeWidth="2" d="M9 6l6 6-6 6"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical Divider Line */}
      {showClassPanel && (
        <div className={`fixed top-0 right-1/2 w-px h-full z-40 ${
          isDarkMode ? 'bg-zinc-800' : 'bg-gray-200'
        }`} />
      )}

      {/* Class Selection Side Panel */}
      <div className={`fixed top-0 right-0 w-1/2 h-full transition-transform duration-300 z-50 ${
        showClassPanel ? 'translate-x-0' : 'translate-x-full'
      } ${isDarkMode ? 'bg-zinc-950' : 'bg-[#faf8f6]'}`}>
        <div className="p-6 h-full overflow-y-auto">
          <button
            onClick={() => setShowClassPanel(false)}
            className={`flex items-center space-x-2 mb-6 text-sm transition-colors ${
              isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="18" 
              height="18" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeWidth="2" d="M19 12H5m7-7l-7 7 7 7"/>
            </svg>
            Back
          </button>

          <h2 className={`text-lg font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Select Class
          </h2>
          <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            View classes of your subject
          </p>

          <div className="grid grid-cols-2 gap-1">
            {classes.map((classItem, index) => (
              <div
                key={index}
                onClick={handleClassClick}
                className={`p-6 rounded-2xl border cursor-pointer transition-all duration-200 hover:shadow-md ${
                  isDarkMode 
                    ? 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800' 
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'
                  }`}>
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      fill="currentColor" 
                      viewBox="0 0 256 256"
                      className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                    >
                      <path d="M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"/>
                    </svg>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    isDarkMode ? 'bg-zinc-800 text-gray-400' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {classItem.days}
                  </span>
                </div>

                <h3 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {classItem.name}
                </h3>
                
                <div className={`text-sm mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  ⏱ {classItem.time}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-zinc-700">
                  <div className="flex items-center space-x-2">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="16" 
                      height="16" 
                      fill="currentColor" 
                      viewBox="0 0 256 256"
                      className={isDarkMode ? 'text-gray-500' : 'text-gray-500'}
                    >
                      <path d="M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"/>
                    </svg>
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {classItem.students} Student
                    </span>
                  </div>
                  <div className={`text-lg ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    ›
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


    </div>
  );
}