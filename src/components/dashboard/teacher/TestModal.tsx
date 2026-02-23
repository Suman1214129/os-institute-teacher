'use client';

import { useState } from 'react';

interface TestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TestModal({ isOpen, onClose }: TestModalProps) {
  const [selectedTest, setSelectedTest] = useState(0);

  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#e8e8e8]" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
        <div className="modal-header flex justify-between items-center p-6 border-b border-[#e8e8e8] sticky top-0 bg-white z-10">
          <h1 className="text-xl font-semibold text-[#1a1a1a]">Set Upcoming Test Exam Schedule</h1>
          <button onClick={onClose} className="close-btn text-2xl p-1 text-[#6b7280] hover:text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">
            ×
          </button>
        </div>
        
        <div className="modal-content p-8">
          <div className="form-group mb-7">
            <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Test name</label>
            <div className="input-with-button flex gap-3">
              <input 
                type="text" 
                className="form-input flex-1 px-4 py-3 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm outline-none focus:border-[#6b7280] focus:bg-white transition-all text-[#1a1a1a]" 
                placeholder="Enter test name"
              />
              <button className="add-description-btn px-5 py-3 border border-[#e0e0e0] bg-white rounded-lg text-sm font-medium text-[#6b7280] hover:bg-[#f3f4f6] transition-colors whitespace-nowrap">
                Add Description
              </button>
            </div>
          </div>

          <div className="form-group mb-7">
            <div className="form-row grid grid-cols-2 gap-4">
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Select Class</label>
                <select className="form-input w-full px-4 py-3 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm outline-none text-[#1a1a1a] focus:border-[#6b7280] focus:bg-white transition-colors" id="classSelect">
                  <option value="">Choose a class</option>
                  <option value="btech-sem1">B.Tech [Sem 1]</option>
                  <option value="btech-sem2">B.Tech [Sem 2] Gita</option>
                  <option value="btech-sem3">B.Tech [Sem 3]</option>
                  <option value="btech-sem4">B.Tech [Sem 4]</option>
                </select>
              </div>
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Select Subject</label>
                <select className="form-input w-full px-4 py-3 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm outline-none text-[#1a1a1a] focus:border-[#6b7280] focus:bg-white transition-colors" id="subjectSelect">
                  <option value="">Choose a subject</option>
                  <option value="java">Java</option>
                  <option value="python">Python</option>
                  <option value="dbms">DBMS</option>
                  <option value="dsa">Data Structures</option>
                  <option value="web">Web Development</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-group mb-7">
            <div className="form-row grid grid-cols-3 gap-4">
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Date</label>
                <div className="input-wrapper relative">
                  <input 
                    type="text" 
                    className="input-with-icon w-full px-4 py-3 pr-12 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm cursor-pointer text-[#1a1a1a] transition-colors" 
                    id="dateInput" 
                    value="Oct 3, 2025" 
                    readOnly 
                    style={{cursor: 'pointer'}}
                  />
                  <button className="input-icon absolute right-3 top-1/2 transform -translate-y-1/2" style={{cursor: 'pointer', background: 'none', border: 'none', padding: '4px'}}>
                    <svg width="20" height="20" viewBox="0 0 256 256" className="text-[#6b7280]">
                      <rect x="40" y="40" width="176" height="176" rx="8" fill="none" stroke="currentColor" strokeWidth="16"/>
                      <line x1="176" y1="24" x2="176" y2="56" fill="none" stroke="currentColor" strokeWidth="16"/>
                      <line x1="80" y1="24" x2="80" y2="56" fill="none" stroke="currentColor" strokeWidth="16"/>
                      <line x1="40" y1="88" x2="216" y2="88" fill="none" stroke="currentColor" strokeWidth="16"/>
                      <circle cx="128" cy="152" r="16"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Time</label>
                <div className="input-wrapper relative">
                  <input 
                    type="text" 
                    className="input-with-icon w-full px-4 py-3 pr-12 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm cursor-pointer text-[#1a1a1a] transition-colors" 
                    id="timeInput" 
                    value="12:30 PM" 
                    readOnly 
                    style={{cursor: 'pointer'}}
                  />
                  <button className="input-icon absolute right-3 top-1/2 transform -translate-y-1/2" style={{cursor: 'pointer', background: 'none', border: 'none', padding: '4px'}}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#6b7280]">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <label className="form-label block text-sm font-semibold mb-2.5 text-[#1a1a1a]">Duration</label>
                <div className="input-wrapper relative">
                  <input 
                    type="text" 
                    className="input-with-icon w-full px-4 py-3 pr-12 border border-[#e0e0e0] bg-[#fafaf9] rounded-lg text-sm cursor-pointer text-[#1a1a1a] transition-colors" 
                    id="durationInput" 
                    value="3h 00m" 
                    readOnly 
                    style={{cursor: 'pointer'}}
                  />
                  <button className="duration-control absolute right-3 top-1/2 transform -translate-y-1/2" style={{cursor: 'pointer', background: 'none', border: 'none', padding: '4px'}}>
                    <svg width="20" height="20" viewBox="0 0 256 256" className="text-[#6b7280]">
                      <polyline points="80 176 128 224 176 176" fill="none" stroke="currentColor" strokeWidth="16"/>
                      <polyline points="80 80 128 32 176 80" fill="none" stroke="currentColor" strokeWidth="16"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <p className="info-text text-sm mt-3 text-[#6b7280]">
              This test will place on Oct 3, 2025 from 12:30 PM until 3:30 PM
            </p>
          </div>

          <div className="form-group mb-7">
            <h2 className="section-title text-base font-semibold text-[#1a1a1a] mb-4">Add Mock Test</h2>
            <div className="tests-panel bg-white border border-[#e8e8e8] rounded-2xl p-6">
              <div className="tests-header flex justify-between items-center mb-4">
                <span className="tests-header-title text-base font-medium text-[#1a1a1a]">Recently generated tests paper</span>
                <a href="#" className="see-all-link text-sm text-[#6b7280] hover:text-[#1a1a1a] font-medium transition-colors">See all</a>
              </div>
              
              <div className="space-y-0">
                {[
                  { name: 'JEE_Mains_MockTest_AI', date: 'May 16, 2025' },
                  { name: 'NEET_MockTest_AI', date: 'May 18, 2025' },
                  { name: 'JEE_Mains_MockTest_AI', date: 'June 8, 2025' },
                  { name: 'JEE_Mains_MockTest_AI', date: 'June 13, 2025' }
                ].map((test, index) => (
                  <div 
                    key={index}
                    onClick={() => setSelectedTest(index)}
                    className="test-item flex justify-between items-center py-4 cursor-pointer hover:bg-[#fafaf9] rounded-lg px-2 transition-colors"
                  >
                    <div className="test-left flex items-center gap-4">
                      <div className={`radio w-5 h-5 border-2 rounded-full relative cursor-pointer transition-all ${
                        selectedTest === index 
                          ? 'border-[#2d2d2d] bg-[#2d2d2d]' 
                          : 'border-[#e0e0e0]'
                      }`}>
                        {selectedTest === index && (
                          <div className="w-2.5 h-2.5 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      <span className="test-name text-sm font-medium text-[#1a1a1a]">{test.name}</span>
                    </div>
                    <span className="test-date text-sm text-[#6b7280] font-normal">{test.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="submit-btn ml-auto flex items-center gap-2 px-7 py-3.5 bg-[#2d2d2d] text-white rounded-xl text-base font-semibold hover:bg-[#1a1a1a] transition-colors"
          >
            <span className="text-lg">+</span>
            Add to Upcoming Test
          </button>
        </div>
      </div>
    </div>
  );
}