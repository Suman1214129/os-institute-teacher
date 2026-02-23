'use client';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendarModal({ isOpen, onClose }: CalendarModalProps) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl p-0 w-[600px] mx-4 border border-[#e8e8e8]" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
        <div className="date-range-picker">
          <div className="picker-topbar flex justify-between items-center p-6 border-b border-[#e8e8e8]">
            <div className="picker-title text-lg font-semibold text-[#1a1a1a]">Select date range</div>
            <div className="picker-nav flex gap-2">
              <button className="w-9 h-9 flex items-center justify-center border border-[#e0e0e0] bg-white hover:bg-[#f5f5f5] rounded-lg text-[#6b7280] transition-all duration-200 text-lg">‹</button>
              <button className="w-9 h-9 flex items-center justify-center border border-[#e0e0e0] bg-white hover:bg-[#f5f5f5] rounded-lg text-[#6b7280] transition-all duration-200 text-lg">›</button>
            </div>
          </div>
          
          <div className="picker-calendars flex p-6 gap-8">
            <div className="picker-calendar flex-1">
              <div className="picker-month-header text-center font-semibold text-[#1a1a1a] mb-4 text-lg">January / 2026</div>
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Mo</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Tu</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">We</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Th</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Fr</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Sa</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Su</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">29</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">30</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">31</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">1</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">2</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">3</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">4</button></td>
                  </tr>
                  <tr>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">5</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">6</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">7</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">8</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">9</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">10</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">11</button></td>
                  </tr>
                  <tr>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">12</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">13</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">14</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm bg-[#2d2d2d] text-white font-semibold rounded-lg">15</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">16</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">17</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">18</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="picker-calendar flex-1">
              <div className="picker-month-header text-center font-semibold text-[#1a1a1a] mb-4 text-lg">February / 2026</div>
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Mo</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Tu</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">We</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Th</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Fr</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Sa</th>
                    <th className="text-xs font-semibold text-[#6b7280] py-3 w-10 uppercase">Su</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">26</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">27</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">28</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">29</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">30</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#9ca3af] hover:bg-[#f3f4f6] rounded-lg transition-colors">31</button></td>
                    <td className="text-center p-1"><button className="w-10 h-10 text-sm text-[#1a1a1a] hover:bg-[#f3f4f6] rounded-lg transition-colors">1</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="picker-footer flex justify-end gap-3 p-6 border-t border-[#e8e8e8]">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm text-[#6b7280] hover:bg-[#f3f4f6] border border-[#e0e0e0] rounded-lg transition-colors font-medium"
            >
              Cancel
            </button>
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm bg-[#2d2d2d] text-white rounded-lg hover:bg-[#1a1a1a] transition-colors font-medium"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}