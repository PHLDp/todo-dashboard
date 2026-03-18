import React, { useState, useEffect, useMemo } from 'react';
import { Search, Settings, Calendar as CalendarIcon, CheckCircle, Clock, AlertCircle, Plus, X, ListTodo, Folder, ChevronLeft, ChevronRight, Moon, Sun, Target, CheckSquare, Filter, PieChart } from 'lucide-react';

// --- Default Data & Configuration ---
const COLOR_PALETTE = [
  { name: 'Red', hex: 'bg-[#ffa6a6]', light: 'bg-[#ffe8e8]', text: 'text-[#8a2c2c]', darkBg: 'bg-[#4c0519]', darkBorder: 'border-[#f43f5e]', darkText: 'text-[#fb7185]' },
  { name: 'Orange', hex: 'bg-[#ffcd7a]', light: 'bg-[#fff2e6]', text: 'text-[#8a5b1c]', darkBg: 'bg-[#422006]', darkBorder: 'border-[#f59e0b]', darkText: 'text-[#fbbf24]' },
  { name: 'Yellow', hex: 'bg-[#fef0a6]', light: 'bg-[#fffce6]', text: 'text-[#8a761c]', darkBg: 'bg-[#422006]', darkBorder: 'border-[#eab308]', darkText: 'text-[#fef08a]' },
  { name: 'Green', hex: 'bg-[#b4f0a0]', light: 'bg-[#eafce6]', text: 'text-[#3c8a1c]', darkBg: 'bg-[#14532d]', darkBorder: 'border-[#22c55e]', darkText: 'text-[#4ade80]' },
  { name: 'Emerald', hex: 'bg-[#6ee7b7]', light: 'bg-[#d1fae5]', text: 'text-[#065f46]', darkBg: 'bg-[#022c22]', darkBorder: 'border-[#10b981]', darkText: 'text-[#6ee7b7]' },
  { name: 'Teal', hex: 'bg-[#a6eedf]', light: 'bg-[#e6fcfa]', text: 'text-[#1c6b5d]', darkBg: 'bg-[#042f2e]', darkBorder: 'border-[#14b8a6]', darkText: 'text-[#5eead4]' },
  { name: 'Cyan', hex: 'bg-[#67e8f9]', light: 'bg-[#cffafe]', text: 'text-[#164e63]', darkBg: 'bg-[#083344]', darkBorder: 'border-[#06b6d4]', darkText: 'text-[#67e8f9]' },
  { name: 'Blue', hex: 'bg-[#8cbcf9]', light: 'bg-[#e6f0ff]', text: 'text-[#1d4b8a]', darkBg: 'bg-[#1e3a8a]', darkBorder: 'border-[#3b82f6]', darkText: 'text-[#60a5fa]' },
  { name: 'Indigo', hex: 'bg-[#a5b4fc]', light: 'bg-[#e0e7ff]', text: 'text-[#3730a3]', darkBg: 'bg-[#1e1b4b]', darkBorder: 'border-[#6366f1]', darkText: 'text-[#a5b4fc]' },
  { name: 'Purple', hex: 'bg-[#cca9f9]', light: 'bg-[#f0e6ff]', text: 'text-[#4a2b7a]', darkBg: 'bg-[#2e1065]', darkBorder: 'border-[#a855f7]', darkText: 'text-[#d8b4fe]' },
  { name: 'Pink', hex: 'bg-[#ffa6c9]', light: 'bg-[#ffe8f0]', text: 'text-[#8a2c51]', darkBg: 'bg-[#4c0519]', darkBorder: 'border-[#ec4899]', darkText: 'text-[#f472b6]' },
  { name: 'Rose', hex: 'bg-[#fda4af]', light: 'bg-[#ffe4e6]', text: 'text-[#9f1239]', darkBg: 'bg-[#4c0519]', darkBorder: 'border-[#f43f5e]', darkText: 'text-[#fda4af]' },
];

const DEFAULT_CATEGORIES = [
  { id: '1', name: 'Work', color: 'bg-[#ff9a76]', textColor: 'text-[#8a3c1c]', lightBg: 'bg-[#ffe8e0]', darkBg: 'bg-[#422006]', darkBorder: 'border-[#f59e0b]', darkText: 'text-[#fbbf24]' },
  { id: '2', name: 'Health', color: 'bg-[#ffa6c9]', textColor: 'text-[#8a2c51]', lightBg: 'bg-[#ffe8f0]', darkBg: 'bg-[#4c0519]', darkBorder: 'border-[#ec4899]', darkText: 'text-[#f472b6]' },
  { id: '3', name: 'Personal', color: 'bg-[#cca9f9]', textColor: 'text-[#4a2b7a]', lightBg: 'bg-[#f0e6ff]', darkBg: 'bg-[#2e1065]', darkBorder: 'border-[#a855f7]', darkText: 'text-[#d8b4fe]' },
  { id: '4', name: 'Finance', color: 'bg-[#8cbcf9]', textColor: 'text-[#1d4b8a]', lightBg: 'bg-[#e6f0ff]', darkBg: 'bg-[#1e3a8a]', darkBorder: 'border-[#3b82f6]', darkText: 'text-[#60a5fa]' },
  { id: '5', name: 'Education', color: 'bg-[#a6eedf]', textColor: 'text-[#1c6b5d]', lightBg: 'bg-[#e6fcfa]', darkBg: 'bg-[#042f2e]', darkBorder: 'border-[#14b8a6]', darkText: 'text-[#5eead4]' },
  { id: '6', name: 'Auto', color: 'bg-[#fef0a6]', textColor: 'text-[#8a761c]', lightBg: 'bg-[#fffce6]', darkBg: 'bg-[#422006]', darkBorder: 'border-[#eab308]', darkText: 'text-[#fef08a]' },
];

const STATUS_OPTIONS = ['Done', 'In Progress', 'Not Started'];
const PRIORITY_OPTIONS = ['High', 'Med', 'Low'];
const YES_NO_OPTIONS = ['Yes', 'No', 'N/A'];

const INITIAL_TASKS = [
  { id: 1, task: 'Submit Report', category: 'Work', important: 'Yes', startDate: '1-Sep-2025', dueDate: 'Sep 2, 2025', priority: 'High', duration: '', status: 'Done', notes: 'Prepare slides and executive summary.', striked: false },
  { id: 2, task: 'Sales Analysis', category: 'Health', important: 'No', startDate: '2-Sep-2025', dueDate: 'Sep 25, 2025', priority: 'Med', duration: '', status: 'In Progress', notes: 'Fasting required before blood test.', striked: false },
  { id: 3, task: 'Client Meeting', category: 'Personal', important: 'N/A', startDate: '3-Sep-2025', dueDate: 'Sep 6, 2025', priority: 'Low', duration: '', status: 'Not Started', notes: 'Check her wishlist online.', striked: false },
  { id: 4, task: 'Project Planning', category: 'Finance', important: 'Yes', startDate: '4-Sep-2025', dueDate: 'Sep 23, 2025', priority: 'Med', duration: '', status: 'Done', notes: 'Add recent achievements.', striked: false },
  { id: 5, task: 'Schedule Workshop', category: 'Education', important: 'No', startDate: '5-Sep-2025', dueDate: 'Sep 12, 2025', priority: 'High', duration: '', status: 'In Progress', notes: 'Verify coverage options before renewal.', striked: false },
];

const INITIAL_DAILY_PRIORITIES = [
  { id: 1, task: 'Submit project report', status: 'Done', priority: 'High' },
  { id: 2, task: 'Pay utility bills', status: 'In Progress', priority: 'Med' },
  { id: 3, task: 'Grocery shopping', status: 'Not Started', priority: 'Low' },
  { id: 4, task: 'Call back client', status: 'Done', priority: 'High' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMyDate(d, m, y) {
  return `${d}-${MONTHS[m]}-${y}`;
}

function parseMyDate(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const day = parseInt(parts[0], 10);
  const monthIndex = MONTHS.indexOf(parts[1]);
  const year = parseInt(parts[2], 10);
  if (isNaN(day) || monthIndex === -1 || isNaN(year)) return null;
  return new Date(year, monthIndex, day);
}

function calculateDuration(dueDateStr) {
  const dueDate = parseMyDate(dueDateStr);
  if (!dueDate) return null;
  const today = new Date();
  
  const utcToday = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const utcDue = Date.UTC(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());
  
  return Math.floor((utcDue - utcToday) / (1000 * 60 * 60 * 24));
}

function getDurationColor(days, darkMode) {
  if (days === null || isNaN(days)) return darkMode ? 'bg-[#1f2b45]' : 'bg-gray-100';
  if (days < 0) return darkMode ? 'bg-[#ef4444]' : 'bg-[#ffa6a6]'; 
  if (days <= 2) return darkMode ? 'bg-[#f97316]' : 'bg-[#ffcd7a]'; 
  if (days <= 6) return darkMode ? 'bg-[#eab308]' : 'bg-[#fef0a6]'; 
  if (days <= 14) return darkMode ? 'bg-[#3b82f6]' : 'bg-[#8cbcf9]'; 
  return darkMode ? 'bg-[#22c55e]' : 'bg-[#a6eedf]'; 
}

// --- Main Application Component ---
export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('dash_dark_mode') === 'true');
  
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('dash_tasks');
    if (saved) return JSON.parse(saved);
    return Array.from({ length: 38 }, (_, i) => INITIAL_TASKS[i] || { id: i + 1, task: '', category: '', important: '', startDate: '', dueDate: '', priority: '', duration: '', status: '', notes: '', striked: false });
  });

  const [dailyPriorities, setDailyPriorities] = useState(() => {
    const saved = localStorage.getItem('dash_daily_priorities');
    if (saved) return JSON.parse(saved);
    return Array.from({ length: 8 }, (_, i) => INITIAL_DAILY_PRIORITIES[i] || { id: i + 1, task: '', status: '', priority: '' });
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('dash_categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [calendarNotes, setCalendarNotes] = useState(() => {
    const saved = localStorage.getItem('dash_calendar_notes');
    return saved ? JSON.parse(saved) : {};
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [searchField, setSearchField] = useState('task');
  const [activeFilter, setActiveFilter] = useState('All'); 
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  // Modal states
  const [activeDatePicker, setActiveDatePicker] = useState(null); 
  const [activeNoteModal, setActiveNoteModal] = useState(null); 

  useEffect(() => {
    localStorage.setItem('dash_tasks', JSON.stringify(tasks));
    localStorage.setItem('dash_daily_priorities', JSON.stringify(dailyPriorities));
    localStorage.setItem('dash_categories', JSON.stringify(categories));
    localStorage.setItem('dash_calendar_notes', JSON.stringify(calendarNotes));
    localStorage.setItem('dash_dark_mode', darkMode);
  }, [tasks, dailyPriorities, categories, calendarNotes, darkMode]);

  // Clean, robust Keyboard Navigation & Shortcuts
  const handleKeyDown = (e, rowIndex, colIndex, type = 'tasks') => {
    const currentList = type === 'tasks' ? tasks : dailyPriorities;
    const colMap = type === 'tasks' ? ['task', 'category', 'important', 'startDate', 'dueDate', 'priority', 'duration', 'status', 'notes'] : ['task', 'status', 'priority'];
    const cellField = colMap[colIndex];

    // Ctrl + D to Delete Row & Shift Up
    if (e.ctrlKey && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      const rowId = currentList[rowIndex].id;

      if (type === 'tasks') {
        setTasks(prev => {
          const updated = prev.filter(t => t.id !== rowId);
          const newId = Math.max(...updated.map(t => t.id), 0) + 1;
          updated.push({ id: newId, task: '', category: '', important: '', startDate: '', dueDate: '', priority: '', duration: '', status: '', notes: '', striked: false });
          return updated;
        });
      } else {
        setDailyPriorities(prev => {
          const updated = prev.filter(t => t.id !== rowId);
          const newId = Math.max(...updated.map(t => t.id), 0) + 1;
          updated.push({ id: newId, task: '', status: '', priority: '' });
          return updated;
        });
      }

      setTimeout(() => {
        const nextId = `${type}-${rowIndex}-${colMap[colIndex]}`;
        const nextEl = document.getElementById(nextId);
        if (nextEl) nextEl.focus();
      }, 50);
      return;
    }

    // Spacebar to trigger Date Pickers
    if (e.key === ' ' || e.key === 'Spacebar') {
      if (['startDate', 'dueDate'].includes(cellField)) {
        e.preventDefault();
        setActiveDatePicker({ 
          taskId: currentList[rowIndex].id, 
          field: cellField, 
          currentDateStr: currentList[rowIndex][cellField],
          cellId: `${type}-${rowIndex}-${cellField}`
        });
        return;
      }
    }

    // Tab Navigation
    if (e.key === 'Tab') {
      e.preventDefault();
      let newRow = rowIndex;
      let newCol = e.shiftKey ? colIndex - 1 : colIndex + 1;

      if (newCol < 0) {
        newCol = colMap.length - 1;
        newRow = Math.max(0, rowIndex - 1);
      } else if (newCol >= colMap.length) {
        newCol = 0;
        newRow = Math.min(currentList.length - 1, rowIndex + 1);
      }
      
      // Skip over duration column
      if (colMap[newCol] === 'duration') {
         newCol = e.shiftKey ? newCol - 1 : newCol + 1;
      }
      
      const nextId = `${type}-${newRow}-${colMap[newCol]}`;
      const nextEl = document.getElementById(nextId);
      if (nextEl) {
        nextEl.focus();
        if (nextEl.tagName === 'INPUT' && (nextEl.type === 'text' || nextEl.type === 'number')) {
            nextEl.select();
        }
      }
      return;
    }

    // Arrow & Enter Navigation
    const isArrowOrEnter = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(e.key);
    if (!isArrowOrEnter) return;

    let newRow = rowIndex;
    let newCol = colIndex;

    if (e.key === 'ArrowUp') newRow = Math.max(0, rowIndex - 1);
    if (e.key === 'ArrowDown' || e.key === 'Enter') newRow = Math.min(currentList.length - 1, rowIndex + 1);
    if (e.key === 'ArrowLeft') newCol = Math.max(0, colIndex - 1);
    if (e.key === 'ArrowRight') newCol = Math.min(colMap.length - 1, colIndex + 1);

    // Skip over duration column when moving left/right
    if (colMap[newCol] === 'duration') {
       newCol = e.key === 'ArrowLeft' ? newCol - 1 : newCol + 1;
    }

    if (newRow !== rowIndex || newCol !== colIndex) {
      e.preventDefault();
      const nextId = `${type}-${newRow}-${colMap[newCol]}`;
      const nextEl = document.getElementById(nextId);
      if (nextEl) {
        nextEl.focus();
        if (nextEl.tagName === 'INPUT' && nextEl.type === 'text') {
            nextEl.select();
        }
      }
    }
  };

  const updateTask = (id, field, value) => {
    setTasks(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, [field]: value } : t);
      
      const lastRowIndex = updated.length - 1;
      const modifiedRowIndex = updated.findIndex(t => t.id === id);
      
      // Auto-add new row ONLY if we type a new Task Name to avoid endless empty rows
      if (modifiedRowIndex === lastRowIndex && field === 'task' && value.toString().trim() !== '') {
        const newId = Math.max(...updated.map(t => t.id), 0) + 1;
        updated.push({ id: newId, task: '', category: '', important: '', startDate: '', dueDate: '', priority: '', duration: '', status: '', notes: '', striked: false });
      }
      return updated;
    });
  };

  const updateDailyPriority = (id, field, value) => {
    setDailyPriorities(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, [field]: value } : t);
      
      const lastRowIndex = updated.length - 1;
      const modifiedRowIndex = updated.findIndex(t => t.id === id);
      
      if (modifiedRowIndex === lastRowIndex && field === 'task' && value.toString().trim() !== '') {
        const newId = Math.max(...updated.map(t => t.id), 0) + 1;
        updated.push({ id: newId, task: '', status: '', priority: '' });
      }
      return updated;
    });
  };

  // Derived Statistics
  const stats = useMemo(() => {
    const validTasks = tasks.filter(t => t.task && t.task.trim() !== '');
    const total = validTasks.length || 1; 

    const doneCount = validTasks.filter(t => t.status === 'Done').length;
    const inProgressCount = validTasks.filter(t => t.status === 'In Progress').length;
    const notStartedCount = validTasks.filter(t => t.status === 'Not Started').length;

    const high = validTasks.filter(t => t.priority === 'High').length;
    const med = validTasks.filter(t => t.priority === 'Med').length;
    const low = validTasks.filter(t => t.priority === 'Low').length;

    const durations = validTasks.map(t => {
      const d = calculateDuration(t.dueDate);
      return d !== null ? d : 0;
    });
    
    const maxDur = durations.length ? Math.max(...durations) : 0;
    const minDur = durations.length ? Math.min(...durations) : 0;
    const avgDur = durations.length ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : 0;

    const catCounts = {};
    categories.forEach(c => catCounts[c.name] = 0); 
    validTasks.forEach(t => {
      if (t.category && catCounts[t.category] !== undefined) {
        catCounts[t.category]++;
      }
    });

    const maxCatCount = Math.max(...Object.values(catCounts), 1); 

    return {
      donePct: Math.round((doneCount / total) * 100),
      inProgressPct: Math.round((inProgressCount / total) * 100),
      notStartedPct: Math.round((notStartedCount / total) * 100),
      overallPct: Math.round((doneCount / total) * 100),
      pHigh: Math.round((high / total) * 100),
      pMed: Math.round((med / total) * 100),
      pLow: Math.round((low / total) * 100),
      durations: { max: maxDur, min: minDur, avg: avgDur },
      categoryDistribution: catCounts,
      maxCatCount,
      totalTasks: validTasks.length,
      doneCount,
      remainingCount: validTasks.length - doneCount,
      dueToday: validTasks.filter(t => {
        const todayStr = formatMyDate(new Date().getDate(), new Date().getMonth(), new Date().getFullYear());
        return t.dueDate === todayStr;
      }).length
    };
  }, [tasks, categories]);

  const filteredTasks = tasks.filter(t => {
    if (activeFilter === 'Done' && t.status !== 'Done') return false;
    if (activeFilter === 'Remain' && (t.status === 'Done' || t.task.trim() === '')) return false;
    if (activeFilter === 'DueToday') {
      const todayStr = formatMyDate(new Date().getDate(), new Date().getMonth(), new Date().getFullYear());
      if (t.dueDate !== todayStr) return false;
    }

    if (!searchTerm) return true;
    const val = t[searchField] || '';
    return val.toString().toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getCategoryColorObj = (catName) => {
    return categories.find(c => c.name === catName) || { color: 'bg-gray-300', lightBg: darkMode ? 'bg-[#1e293b]' : 'bg-gray-100', textColor: darkMode ? 'text-gray-200' : 'text-gray-800', darkBg: 'bg-[#1f2b45]', darkBorder: 'border-[#334155]', darkText: 'text-gray-300' };
  };

  // Theme Classes
  const theme = {
    bgApp: darkMode ? 'bg-[#0b1120]' : 'bg-[#e8f4f1]',
    bgPanel: darkMode ? 'bg-[#111827]' : 'bg-white',
    bgRowAlt: darkMode ? 'bg-[#161f33]' : 'bg-[#fcfcfc]',
    bgRowHover: darkMode ? 'hover:bg-[#1f2b45]' : 'hover:bg-[#eef8f6]',
    border: darkMode ? 'border-[#1f2b45]' : 'border-gray-200',
    borderLight: darkMode ? 'border-[#1f2b45]' : 'border-gray-100',
    textMain: darkMode ? 'text-gray-100' : 'text-gray-800',
    textMuted: darkMode ? 'text-[#8ba3c7]' : 'text-gray-500', 
    frameBorder: darkMode ? 'border-[#000000]' : 'border-[#202020]',
    inputBg: darkMode ? 'bg-[#1a2438]' : 'bg-transparent',
  };

  return (
    <div className={`min-h-screen ${theme.bgApp} p-2 lg:p-4 font-sans flex items-center justify-center transition-colors duration-300`}>
      
      {/* Scrollbar Global Styling */}
      <style>{`
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: ${darkMode ? '#111827' : '#f8fafc'}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb { background: ${darkMode ? '#334155' : '#cbd5e1'}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${darkMode ? '#475569' : '#94a3b8'}; }
      `}</style>

      {/* Modals */}
      {isCategoryModalOpen && (
        <CategoryModal 
          categories={categories} 
          setCategories={setCategories} 
          onClose={() => setIsCategoryModalOpen(false)} 
          darkMode={darkMode}
        />
      )}
      
      {activeDatePicker && (
        <DatePickerModal
          onClose={() => {
            const cellIdToFocus = activeDatePicker.cellId;
            setActiveDatePicker(null);
            setTimeout(() => {
              const el = document.getElementById(cellIdToFocus);
              if (el) el.focus();
            }, 50);
          }}
          onSelectDate={(d, m, y) => {
            updateTask(activeDatePicker.taskId, activeDatePicker.field, formatMyDate(d, m, y));
            const cellIdToFocus = activeDatePicker.cellId;
            setActiveDatePicker(null);
            setTimeout(() => {
              const el = document.getElementById(cellIdToFocus);
              if (el) el.focus();
            }, 50);
          }}
          darkMode={darkMode}
          currentDateStr={activeDatePicker.currentDateStr}
        />
      )}

      {activeNoteModal && (
        <NoteModal
          dateStr={activeNoteModal.dateStr}
          currentNote={calendarNotes[activeNoteModal.dateStr]}
          onSave={(noteData) => {
            setCalendarNotes(prev => ({ ...prev, [activeNoteModal.dateStr]: noteData }));
            setActiveNoteModal(null);
          }}
          onClose={() => setActiveNoteModal(null)}
          darkMode={darkMode}
        />
      )}

      {/* Screen Frame */}
      <div className={`w-[98vw] max-w-[1900px] mx-auto ${theme.bgPanel} rounded-2xl shadow-2xl overflow-hidden border-[6px] ${theme.frameBorder} relative h-[96vh] flex flex-col transition-colors duration-300`}>
        
        {/* Main Dashboard Body */}
        <div className="flex flex-col xl:flex-row h-full overflow-hidden">
          
          {/* LEFT SIDEBAR */}
          <div className={`w-full xl:w-[320px] ${theme.bgPanel} border-r ${theme.border} flex flex-col p-4 shrink-0 overflow-y-auto`}>
            
            {/* Title Section */}
            <div className={`flex justify-between items-center border-b ${theme.border} pb-2 mb-4 shrink-0`}>
              <div className="text-center w-full">
                <h2 className={`text-[28px] font-semibold tracking-wide ${theme.textMain}`}>To-Do List</h2>
                <div className={`text-[10px] ${theme.textMuted} mt-1 flex justify-between items-center w-full px-2`}>
                  <span>✨ Plan, act, achieve & celebrate</span>
                  <span className={`font-bold px-2 py-0.5 rounded-sm ${darkMode ? 'bg-[#22c55e]/20 text-[#4ade80]' : 'bg-[#ffcd7a] text-[#8a5b1c]'}`}>{formatMyDate(new Date().getDate(), new Date().getMonth(), new Date().getFullYear())}</span>
                </div>
              </div>
            </div>

            {/* Calendar Widget */}
            <div className="shrink-0">
              <CalendarWidget 
                notes={calendarNotes} 
                onDoubleTapDay={(d, m, y) => setActiveNoteModal({ dateStr: formatMyDate(d, m, y) })}
                darkMode={darkMode}
                theme={theme}
              />
            </div>

            {/* Today's Affirmation */}
            <div className={`mt-4 ${darkMode ? 'bg-[#3b82f6]/10 border border-[#3b82f6]/30' : 'bg-[#a6eedf] shadow-sm'} rounded text-center py-2 px-4 shrink-0`}>
               <div className={`${darkMode ? 'text-[#60a5fa]' : 'text-[#1c6b5d]'} text-xs font-bold mb-1`}>Today's Affirmation</div>
               <div className={`${darkMode ? 'text-gray-300' : 'text-[#155449]'} text-xs italic`}>"I radiate kindness and confidence daily"</div>
            </div>

            {/* Status Section */}
            <div className="mt-4 shrink-0">
              <div className={`${darkMode ? 'bg-[#1e1b4b] text-[#a78bfa]' : 'bg-[#cca9f9] text-white'} text-center py-1.5 font-bold rounded-t-lg text-xs tracking-wider flex items-center justify-center gap-2`}>
                ✓ STATUS
              </div>
              <div className={`border ${darkMode ? 'border-[#1e1b4b]' : 'border-[#cca9f9]'} border-t-0 p-3 rounded-b-lg space-y-3 ${theme.bgPanel}`}>
                <ProgressBar label="Done" value={stats.donePct} color={darkMode ? "bg-[#22c55e]" : "bg-[#a6eedf]"} dotColor={darkMode ? "bg-[#22c55e]" : "bg-[#a6eedf]"} darkMode={darkMode} />
                <ProgressBar label="In Progress" value={stats.inProgressPct} color={darkMode ? "bg-[#3b82f6]" : "bg-[#ffcd7a]"} dotColor={darkMode ? "bg-[#3b82f6]" : "bg-[#ffcd7a]"} darkMode={darkMode}/>
                <ProgressBar label="Not Started" value={stats.notStartedPct} color={darkMode ? "bg-[#ef4444]" : "bg-[#ffa6a6]"} dotColor={darkMode ? "bg-[#ef4444]" : "bg-[#ffa6a6]"} darkMode={darkMode}/>
                <div className={`border-t ${theme.borderLight} pt-2 mt-2`}>
                  <ProgressBar label="✓ Overall Progress" value={stats.overallPct} color={darkMode ? "bg-[#a855f7]" : "bg-[#8cbcf9]"} darkMode={darkMode} />
                </div>
              </div>
            </div>

            {/* Priority Section */}
            <div className="mt-4 shrink-0">
              <div className={`${darkMode ? 'bg-[#422006] text-[#fbbf24]' : 'bg-[#ffcd7a] text-white'} text-center py-1.5 font-bold rounded-t-lg text-xs tracking-wider flex items-center justify-center gap-2`}>
                🔥 PRIORITY
              </div>
              <div className={`border ${darkMode ? 'border-[#422006]' : 'border-[#ffcd7a]'} border-t-0 p-3 rounded-b-lg space-y-3 ${theme.bgPanel}`}>
                <ProgressBar label="High" value={stats.pHigh} color={darkMode ? "bg-[#f43f5e]" : "bg-[#ff9a76]"} dotColor={darkMode ? "bg-[#f43f5e]" : "bg-[#ff9a76]"} darkMode={darkMode}/>
                <ProgressBar label="Medium" value={stats.pMed} color={darkMode ? "bg-[#f59e0b]" : "bg-[#ffa6c9]"} dotColor={darkMode ? "bg-[#f59e0b]" : "bg-[#ffa6c9]"} darkMode={darkMode}/>
                <ProgressBar label="Low" value={stats.pLow} color={darkMode ? "bg-[#8b5cf6]" : "bg-[#cca9f9]"} dotColor={darkMode ? "bg-[#8b5cf6]" : "bg-[#cca9f9]"} darkMode={darkMode}/>
              </div>
            </div>

            {/* Daily Priorities Box */}
            <div className="mt-4 flex flex-col shrink-0 pb-4">
              <div className={`${darkMode ? 'bg-[#4c0519] text-[#fb7185]' : 'bg-[#ffa6a6] text-white'} text-center py-1.5 font-bold rounded-t-lg text-xs tracking-wider flex items-center justify-center gap-2`}>
                 🎯 Daily Priorities Box
              </div>
              <div className={`border ${darkMode ? 'border-[#4c0519]' : 'border-[#ffa6a6]'} border-t-0 rounded-b-lg ${theme.bgPanel} flex flex-col overflow-hidden max-h-[200px]`}>
                <div className={`grid grid-cols-[1fr_70px_60px] text-[9px] font-bold ${theme.textMuted} ${darkMode ? 'bg-[#161f33]' : 'bg-gray-50'} py-1 px-2 border-b ${theme.border}`}>
                  <div>🎯 TASK</div>
                  <div className="text-center">✓ STATUS</div>
                  <div className="text-center">🔥 PRIORITY</div>
                </div>
                <div className="overflow-auto p-1 space-y-1">
                  {dailyPriorities.map((dp, idx) => (
                    <div key={dp.id} className={`grid grid-cols-[1fr_70px_60px] gap-1 text-[10px] items-center ${theme.bgRowAlt} border ${theme.borderLight} rounded-sm`}>
                      <input 
                        id={`dp-${idx}-task`}
                        type="text" 
                        value={dp.task} 
                        onChange={(e) => updateDailyPriority(dp.id, 'task', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, idx, 0, 'dp')}
                        className={`w-full bg-transparent border-none focus:ring-2 focus:ring-blue-400 px-1 py-1 ${theme.textMain} font-medium outline-none`}
                        placeholder="..."
                      />
                      <StatusSelect 
                        id={`dp-${idx}-status`}
                        value={dp.status} 
                        onChange={(val) => updateDailyPriority(dp.id, 'status', val)}
                        onKeyDown={(e) => handleKeyDown(e, idx, 1, 'dp')}
                        darkMode={darkMode}
                      />
                      <PrioritySelect 
                        id={`dp-${idx}-priority`}
                        value={dp.priority} 
                        onChange={(val) => updateDailyPriority(dp.id, 'priority', val)}
                        onKeyDown={(e) => handleKeyDown(e, idx, 2, 'dp')}
                        compact
                        darkMode={darkMode}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT MAIN AREA */}
          <div className={`flex-1 flex flex-col ${theme.bgPanel} overflow-hidden border-l ${theme.border}`}>
            
            {/* Top Dashboard Row Widgets */}
            <div className={`p-4 flex gap-4 overflow-x-auto ${theme.bgPanel} border-b ${theme.border} shrink-0`}>
              
              {/* Control Panel */}
              <div className={`flex-1 min-w-[340px] border ${darkMode ? 'border-[#2e1065]' : 'border-[#ffcd7a]'} rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[190px]`}>
                 <div className={`${darkMode ? 'bg-[#2e1065] text-[#d8b4fe]' : 'bg-[#ffcd7a] text-[#8a5b1c]'} font-bold py-2 px-5 text-xs tracking-wider flex justify-between items-center`}>
                   <span className="flex items-center gap-1"><Folder className="w-3.5 h-3.5"/> CONTROL PANEL</span>
                   <div className="flex gap-1">
                     <button onClick={() => setDarkMode(!darkMode)} className={`hover:bg-black/10 p-1.5 rounded transition-colors ${darkMode ? 'text-[#d8b4fe]' : 'text-[#8a5b1c]'}`} title="Toggle Theme">
                       {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                     </button>
                     <button onClick={() => setIsCategoryModalOpen(true)} className={`hover:bg-black/10 p-1.5 rounded transition-colors ${darkMode ? 'text-[#d8b4fe]' : 'text-[#8a5b1c]'}`} title="Manage Categories">
                       <Settings className="w-4 h-4" />
                     </button>
                   </div>
                 </div>
                 <div className={`p-5 ${theme.bgPanel} flex-1 flex flex-col justify-around text-xs`}>
                    
                    {/* Advanced Search */}
                    <div className="flex gap-2 items-center mb-2">
                      <div className={`relative flex-1 flex border ${darkMode ? 'border-[#2e1065]' : 'border-[#ffcd7a]'} rounded overflow-hidden focus-within:ring-2 focus-within:ring-blue-400`}>
                        <select 
                          value={searchField} 
                          onChange={e => setSearchField(e.target.value)}
                          className={`text-[10px] px-3 py-2 outline-none font-bold border-r ${darkMode ? 'border-[#2e1065] bg-[#1e1b4b] text-[#d8b4fe]' : 'border-[#ffcd7a] bg-[#fff2e6] text-[#8a5b1c]'}`}
                        >
                          <option value="task">Task</option>
                          <option value="category">Category</option>
                          <option value="status">Status</option>
                          <option value="priority">Priority</option>
                          <option value="notes">Notes</option>
                        </select>
                        <div className="relative flex-1">
                          <Search className={`w-3.5 h-3.5 ${theme.textMuted} absolute left-3 top-1/2 transform -translate-y-1/2`} />
                          <input 
                            type="text" 
                            placeholder={`Search ${searchField}...`} 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`w-full pl-9 pr-2 py-2 text-[10px] font-medium outline-none ${theme.bgPanel} ${theme.textMain}`}
                          />
                        </div>
                      </div>
                      {activeFilter !== 'All' && (
                         <div className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-2 rounded cursor-pointer text-[10px] font-bold" onClick={() => setActiveFilter('All')} title="Clear Filter">
                           <Filter className="w-3 h-3"/> Clear
                         </div>
                      )}
                    </div>
                    
                    {/* Stats Grid (Double Click to Filter) */}
                    <div className={`grid grid-cols-2 gap-3 mt-3 pt-3 border-t ${theme.borderLight} text-[10px]`}>
                      <div 
                        onDoubleClick={() => setActiveFilter('All')} 
                        title="Double-click to view all tasks"
                        className={`flex justify-between items-center px-3 py-2 rounded-lg border-2 cursor-pointer transition-transform hover:scale-[1.02] ${darkMode ? 'bg-[#2e1065] border-[#a855f7] text-[#d8b4fe]' : 'bg-[#f0e6ff] border-[#cca9f9] text-[#4a2b7a]'}`}
                      >
                        <span className="flex items-center gap-1.5 font-bold"><ListTodo className="w-4 h-4"/> Total</span>
                        <span className="font-extrabold text-sm">{stats.totalTasks}</span>
                      </div>
                      
                      <div 
                        onDoubleClick={() => setActiveFilter('Done')} 
                        title="Double-click to view Done tasks"
                        className={`flex justify-between items-center px-3 py-2 rounded-lg border-2 cursor-pointer transition-transform hover:scale-[1.02] ${darkMode ? 'bg-[#14532d] border-[#22c55e] text-[#4ade80]' : 'bg-[#eafce6] border-[#b4f0a0] text-[#3c8a1c]'}`}
                      >
                        <span className="flex items-center gap-1.5 font-bold"><CheckSquare className="w-4 h-4"/> Done</span>
                        <span className="font-extrabold text-sm">{stats.doneCount}</span>
                      </div>
                      
                      <div 
                        onDoubleClick={() => setActiveFilter('Remain')} 
                        title="Double-click to view Remaining tasks"
                        className={`flex justify-between items-center px-3 py-2 rounded-lg border-2 cursor-pointer transition-transform hover:scale-[1.02] ${darkMode ? 'bg-[#4c0519] border-[#f43f5e] text-[#fb7185]' : 'bg-[#ffe8e8] border-[#ffa6a6] text-[#8a2c2c]'}`}
                      >
                        <span className="flex items-center gap-1.5 font-bold"><Target className="w-4 h-4"/> Remain</span>
                        <span className="font-extrabold text-sm">{stats.remainingCount}</span>
                      </div>
                      
                      <div 
                        onDoubleClick={() => setActiveFilter('DueToday')} 
                        title="Double-click to view Tasks Due Today"
                        className={`flex justify-between items-center px-3 py-2 rounded-lg border-2 cursor-pointer transition-transform hover:scale-[1.02] ${darkMode ? 'bg-[#1e3a8a] border-[#3b82f6] text-[#60a5fa]' : 'bg-[#e6f0ff] border-[#8cbcf9] text-[#1d4b8a]'}`}
                      >
                        <span className="flex items-center gap-1.5 font-bold"><Clock className="w-4 h-4"/> Due Today</span>
                        <span className="font-extrabold text-sm">{stats.dueToday}</span>
                      </div>
                    </div>

                 </div>
              </div>

              {/* Duration Chart */}
              <div className={`flex-1 min-w-[260px] border ${darkMode ? 'border-[#042f2e]' : 'border-[#b4f0a0]'} rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[190px]`}>
                 <div className={`${darkMode ? 'bg-[#042f2e] text-[#5eead4]' : 'bg-[#b4f0a0] text-[#3c8a1c]'} font-bold py-2 px-5 text-xs tracking-wider flex items-center justify-center gap-1`}>
                   ⏳ DURATION (Days)
                 </div>
                 <div className={`p-5 ${theme.bgPanel} flex-1 flex flex-col justify-around`}>
                    <ProgressBar label="Max Duration" value={stats.durations.max} max={Math.max(stats.durations.max, 30)} color={darkMode ? "bg-[#f43f5e]" : "bg-[#ff9a76]"} dotColor={darkMode ? "bg-[#f43f5e]" : "bg-[#ff9a76]"} darkMode={darkMode} />
                    <ProgressBar label="Avg Duration" value={stats.durations.avg} max={Math.max(stats.durations.max, 30)} color={darkMode ? "bg-[#eab308]" : "bg-[#fef0a6]"} dotColor={darkMode ? "bg-[#eab308]" : "bg-[#fef0a6]"} darkMode={darkMode} />
                    <ProgressBar label="Min Duration" value={stats.durations.min} max={Math.max(stats.durations.max, 30)} color={darkMode ? "bg-[#22c55e]" : "bg-[#a6eedf]"} dotColor={darkMode ? "bg-[#22c55e]" : "bg-[#a6eedf]"} darkMode={darkMode} />
                 </div>
              </div>

              {/* Category Chart */}
              <div className={`flex-[1.2] min-w-[300px] border ${darkMode ? 'border-[#1e3a8a]' : 'border-[#8cbcf9]'} rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[190px]`}>
                 <div className={`${darkMode ? 'bg-[#1e3a8a] text-[#60a5fa]' : 'bg-[#8cbcf9] text-[#1d4b8a]'} font-bold py-2 px-5 text-xs tracking-wider flex items-center justify-center gap-2`}>
                   <PieChart className="w-4 h-4"/> CATEGORY
                 </div>
                 <div className={`relative h-full flex flex-col p-2 pt-4 ${theme.bgPanel}`}>
                    <div className={`flex-1 flex items-end justify-around gap-2 px-4 pb-4 border-b ${theme.borderLight}`}>
                      {categories.map(cat => {
                        const count = stats.categoryDistribution[cat.name] || 0;
                        const heightPct = stats.maxCatCount > 0 ? (count / stats.maxCatCount) * 100 : 0;
                        return (
                          <div key={cat.id} className="flex flex-col items-center w-full h-full justify-end group">
                            <span className={`text-[10px] font-bold ${theme.textMuted} mb-1`}>{count > 0 ? count : ''}</span>
                            <div className={`w-full max-w-[24px] rounded-t-sm transition-all duration-500 ${cat.color}`} style={{ height: `${heightPct}%`, minHeight: count > 0 ? '4px' : '0' }}></div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="flex justify-around mt-2 px-4 pb-1">
                       {categories.map(cat => (
                         <div key={`leg-${cat.id}`} className="flex items-center gap-1">
                           <div className={`w-2 h-2 rounded-sm ${cat.color}`}></div>
                           <span className={`text-[8px] ${theme.textMuted} truncate max-w-[35px]`} title={cat.name}>{cat.name}</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>

            </div>

            {/* Task Tracking Table */}
            <div className={`flex-1 overflow-auto ${theme.bgPanel} relative`}>
              <table className="w-full text-left border-collapse min-w-[1100px] table-fixed">
                <thead className={`sticky top-0 z-10 text-[9px] uppercase font-bold ${darkMode ? 'text-gray-200 shadow-md' : 'text-gray-800 shadow-sm'} whitespace-nowrap`}>
                  <tr>
                    <th className={`p-1.5 border ${theme.borderLight} w-8 text-center ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>#</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-44 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>✎ TASK</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-28 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>📁 CATEGORY</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-20 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>⭐ Important</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-24 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>📅 START DATE</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-24 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>📅 DUE DATE</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-24 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>⚡ PRIORITY</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-28 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>⏳ DURATION (Days)</th>
                    <th className={`p-1.5 border ${theme.borderLight} w-28 ${darkMode ? 'bg-[#1f2b45]' : 'bg-[#a6eedf]'}`}>✓ STATUS</th>
                    <th className={`p-1.5 border ${theme.borderLight} ${darkMode ? 'bg-[#2b1f45] text-[#d8b4fe]' : 'bg-[#fef0a6] text-[#8a761c]'}`}>📝 NOTES</th>
                  </tr>
                </thead>
                <tbody className="text-[10.5px]">
                  {filteredTasks.map((t, rowIndex) => {
                    const catTheme = getCategoryColorObj(t.category);
                    const isEven = rowIndex % 2 === 0;
                    const calcDur = calculateDuration(t.dueDate);
                    const durDisplay = calcDur !== null ? calcDur : '';
                    const durColor = getDurationColor(calcDur, darkMode);
                    const durWidth = calcDur !== null ? (calcDur < 0 ? 100 : Math.min((calcDur / 30) * 100, 100)) : 0;
                    
                    const isStriked = t.striked;
                    const strikeClass = isStriked ? "line-through font-normal opacity-50" : "font-semibold";
                    const strikeClassBold = isStriked ? "line-through font-normal opacity-50" : "font-bold";
                    
                    return (
                      <tr key={t.id} className={`${isEven ? theme.bgPanel : theme.bgRowAlt} ${theme.bgRowHover} transition-colors border-b ${theme.borderLight}`}>
                        <td 
                          className={`p-1 border-r ${theme.borderLight} text-center font-bold ${theme.textMuted} cursor-pointer hover:bg-black/10`} 
                          title="Double-click to cross out. Ctrl+D to delete."
                          onDoubleClick={() => updateTask(t.id, 'striked', !t.striked)}
                        >
                          {rowIndex + 1}
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight}`}>
                          <input 
                            id={`tasks-${rowIndex}-task`}
                            type="text" 
                            value={t.task} 
                            onChange={(e) => updateTask(t.id, 'task', e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 0)}
                            className={`w-full bg-transparent border-none focus:ring-2 focus:ring-blue-400 px-1 py-1 rounded outline-none ${strikeClass} ${theme.textMain}`}
                            placeholder=""
                          />
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight}`}>
                          <div className={`flex items-center w-full px-1 py-0.5 rounded-sm transition-colors focus-within:ring-2 focus-within:ring-blue-400 ${t.category ? (darkMode ? `${catTheme.darkBg} ${catTheme.darkBorder} border` : catTheme.lightBg) : ''}`}>
                            {t.category && <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${catTheme.color} ${isStriked ? 'opacity-50' : ''}`}></div>}
                            <select
                              id={`tasks-${rowIndex}-category`}
                              value={t.category}
                              onChange={(e) => {
                                if (e.target.value === '_manage_') {
                                  setIsCategoryModalOpen(true);
                                  return; 
                                }
                                updateTask(t.id, 'category', e.target.value);
                              }}
                              onKeyDown={(e) => handleKeyDown(e, rowIndex, 1)}
                              title="Press Alt+Down or Space to open menu"
                              className={`w-full bg-transparent appearance-none outline-none focus:ring-0 cursor-pointer ${strikeClassBold} ${t.category ? (darkMode ? catTheme.darkText : catTheme.textColor) : theme.textMuted}`}
                            >
                              <option value="">-</option>
                              {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                              <option value="_manage_" className="text-blue-500 font-bold bg-blue-900/20">➕ Manage...</option>
                            </select>
                          </div>
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight} text-center`}>
                          <select
                            id={`tasks-${rowIndex}-important`}
                            value={t.important}
                            onChange={(e) => updateTask(t.id, 'important', e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 2)}
                            title="Press Alt+Down or Space to open menu"
                            className={`w-full bg-transparent text-center appearance-none outline-none focus:ring-2 focus:ring-blue-400 py-1 rounded-sm cursor-pointer ${strikeClass} ${theme.textMain}`}
                          >
                            <option value="">-</option>
                            {YES_NO_OPTIONS.map(o => <option key={o} value={o} className={darkMode ? 'bg-gray-800' : 'bg-white'}>{o}</option>)}
                          </select>
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight}`}>
                           <input 
                            id={`tasks-${rowIndex}-startDate`}
                            type="text" 
                            value={t.startDate} 
                            onChange={(e) => updateTask(t.id, 'startDate', e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 3)}
                            onDoubleClick={() => setActiveDatePicker({ taskId: t.id, field: 'startDate', currentDateStr: t.startDate, cellId: `tasks-${rowIndex}-startDate` })}
                            readOnly
                            title="Press Space or Double Click to open Calendar"
                            className={`w-full bg-transparent text-center border-none focus:ring-2 focus:ring-blue-400 px-1 py-1 rounded-sm outline-none cursor-pointer ${strikeClass} ${theme.textMain} ${darkMode ? 'hover:bg-[#1f2b45]' : 'hover:bg-teal-50'}`}
                          />
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight}`}>
                           <input 
                            id={`tasks-${rowIndex}-dueDate`}
                            type="text" 
                            value={t.dueDate} 
                            onChange={(e) => updateTask(t.id, 'dueDate', e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 4)}
                            onDoubleClick={() => setActiveDatePicker({ taskId: t.id, field: 'dueDate', currentDateStr: t.dueDate, cellId: `tasks-${rowIndex}-dueDate` })}
                            readOnly
                            title="Press Space or Double Click to open Calendar"
                            className={`w-full bg-transparent text-center border-none focus:ring-2 focus:ring-blue-400 px-1 py-1 rounded-sm outline-none cursor-pointer ${strikeClass} ${theme.textMain} ${darkMode ? 'hover:bg-[#1f2b45]' : 'hover:bg-teal-50'}`}
                          />
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight} text-center`}>
                           <div className={`rounded-sm transition-colors border border-transparent`}>
                             <PrioritySelect 
                               id={`tasks-${rowIndex}-priority`}
                               value={t.priority} 
                               onChange={(val) => updateTask(t.id, 'priority', val)} 
                               onKeyDown={(e) => handleKeyDown(e, rowIndex, 5)}
                               darkMode={darkMode}
                               striked={isStriked}
                             />
                           </div>
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight} relative group/dur`}>
                           <div className="flex items-center h-full px-1">
                             <div className={`w-full h-4 ${darkMode ? 'bg-[#1f2b45]' : 'bg-gray-100'} rounded-sm overflow-hidden relative flex items-center shadow-inner ${isStriked ? 'opacity-50 grayscale' : ''}`}>
                               {calcDur !== null && (
                                 <div 
                                    className={`absolute left-0 top-0 bottom-0 ${durColor} transition-all`} 
                                    style={{width: `${durWidth}%`}}
                                 ></div>
                               )}
                               <div className={`w-full text-center z-10 relative text-[10px] h-full flex items-center justify-center ${strikeClassBold} ${darkMode ? 'text-white drop-shadow-md' : 'text-gray-800 mix-blend-multiply opacity-80'}`}>
                                 {durDisplay}
                               </div>
                             </div>
                             <input 
                                id={`tasks-${rowIndex}-duration`}
                                type="text"
                                readOnly
                                value=""
                                onKeyDown={(e) => handleKeyDown(e, rowIndex, 6)}
                                className="absolute inset-0 opacity-0 cursor-default focus:ring-2 focus:ring-blue-400 focus:outline-none"
                             />
                           </div>
                        </td>
                        <td className={`p-1 border-r ${theme.borderLight}`}>
                           <div className={`rounded-sm transition-colors border border-transparent`}>
                             <StatusSelect 
                               id={`tasks-${rowIndex}-status`}
                               value={t.status} 
                               onChange={(val) => updateTask(t.id, 'status', val)} 
                               onKeyDown={(e) => handleKeyDown(e, rowIndex, 7)} // status is mapped index 7 (skipped duration)
                               darkMode={darkMode}
                               striked={isStriked}
                             />
                           </div>
                        </td>
                        <td className="p-1 relative group/notes flex items-center h-full">
                           <input 
                            id={`tasks-${rowIndex}-notes`}
                            type="text" 
                            value={t.notes} 
                            onChange={(e) => updateTask(t.id, 'notes', e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, rowIndex, 8)} // notes is mapped index 8
                            className={`w-full bg-transparent border-none focus:ring-2 focus:ring-blue-400 px-2 py-1 rounded-sm outline-none ${strikeClass} ${theme.textMuted}`}
                          />
                          {t.notes && (
                            <div className="absolute right-2 bottom-full mb-1 hidden group-hover/notes:block z-50 pointer-events-none">
                              <div className={`px-3 py-2 text-[11px] font-bold rounded shadow-xl whitespace-nowrap ${darkMode ? 'bg-[#3b82f6] text-white' : 'bg-gray-800 text-white'}`}>
                                {t.notes}
                              </div>
                              <div className={`w-2 h-2 transform rotate-45 absolute -bottom-1 right-4 ${darkMode ? 'bg-[#3b82f6]' : 'bg-gray-800'}`}></div>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

// --- Subcomponents ---

function ProgressBar({ label, value, color, dotColor, darkMode, max = 100 }) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  
  return (
    <div className={`flex items-center gap-2 text-[10px]`}>
      {dotColor && <div className={`w-1.5 h-1.5 rounded-sm ${dotColor}`}></div>}
      <div className={`w-20 truncate font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{label}</div>
      <div className={`w-8 text-right font-bold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{value}{max === 100 ? '%' : ''}</div>
      <div className={`flex-1 ${darkMode ? 'bg-[#1f2b45]' : 'bg-gray-100'} h-2.5 rounded-sm overflow-hidden flex`}>
        <div 
          className={`h-full ${color} transition-all duration-500 ease-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function StatusSelect({ value, onChange, onKeyDown, id, darkMode, striked }) {
  const getStyles = (status) => {
    switch(status) {
      case 'Done': return darkMode ? 'bg-[#14532d] text-[#4ade80] border-[#22c55e]' : 'bg-[#eafce6] text-[#3c8a1c] border-[#b4f0a0]';
      case 'In Progress': return darkMode ? 'bg-[#1e3a8a] text-[#60a5fa] border-[#3b82f6]' : 'bg-[#e6f0ff] text-[#1d4b8a] border-[#8cbcf9]';
      case 'Not Started': return darkMode ? 'bg-[#7f1d1d] text-[#f87171] border-[#ef4444]' : 'bg-[#ffe8e8] text-[#8a2c2c] border-[#ffa6a6]';
      default: return `bg-transparent ${darkMode ? 'text-gray-500' : 'text-gray-400'} border-transparent`;
    }
  };

  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      title="Press Alt+Down or Space to open menu"
      className={`w-full appearance-none outline-none focus:ring-2 focus:ring-blue-400 py-0.5 px-1 rounded-sm text-[9px] text-center border cursor-pointer ${striked ? 'line-through font-normal opacity-50' : 'font-bold'} ${getStyles(value)}`}
    >
      <option value="" className={darkMode ? 'bg-gray-800 text-white font-normal' : 'bg-white font-normal'}>-</option>
      {STATUS_OPTIONS.map(s => <option key={s} value={s} className={darkMode ? 'bg-gray-800 text-white font-normal' : 'bg-white font-normal'}>{s}</option>)}
    </select>
  );
}

function PrioritySelect({ value, onChange, onKeyDown, compact, id, darkMode, striked }) {
  const getStyles = (p) => {
    switch(p) {
      case 'High': return darkMode ? 'bg-[#4c0519] border-[#f43f5e] text-[#fb7185] border' : 'bg-[#a6eedf] text-[#1c6b5d] border border-transparent';
      case 'Med': return darkMode ? 'bg-[#422006] border-[#f59e0b] text-[#fbbf24] border' : 'bg-[#ffcd7a] text-[#8a5b1c] border border-transparent';
      case 'Low': return darkMode ? 'bg-[#2e1065] border-[#a855f7] text-[#d8b4fe] border' : 'bg-[#fef0a6] text-[#8a761c] border border-transparent';
      default: return `bg-transparent ${darkMode ? 'text-gray-500' : 'text-gray-400'} border border-transparent`;
    }
  };

  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      title="Press Alt+Down or Space to open menu"
      className={`w-full appearance-none outline-none focus:ring-2 focus:ring-blue-400 py-0.5 px-1 rounded text-[9px] text-center cursor-pointer ${striked ? 'line-through font-normal opacity-50' : 'font-bold'} ${getStyles(value)}`}
    >
      <option value="" className={darkMode ? 'bg-gray-800 text-white font-normal' : 'bg-white font-normal'}>-</option>
      {PRIORITY_OPTIONS.map(p => <option key={p} value={p} className={darkMode ? 'bg-gray-800 text-white font-normal' : 'bg-white font-normal'}>{p}</option>)}
    </select>
  );
}

function CalendarWidget({ notes, onDoubleTapDay, darkMode, theme }) {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const changeMonth = (offset) => {
    let newM = currentMonth + offset;
    let newY = currentYear;
    if (newM > 11) { newM = 0; newY++; }
    if (newM < 0) { newM = 11; newY--; }
    setCurrentMonth(newM);
    setCurrentYear(newY);
  };

  return (
    <div className={`${theme.bgPanel} border ${darkMode ? 'border-[#1e293b]' : 'border-[#a6eedf]'} rounded-lg overflow-hidden shadow-sm select-none`}>
      <div className={`flex justify-between items-center text-xs font-bold ${darkMode ? 'bg-[#1e293b] text-[#22c55e]' : 'bg-[#a6eedf] text-[#1c6b5d]'} p-1 px-2`}>
        <button onClick={() => changeMonth(-1)} className={`hover:bg-black/10 p-0.5 rounded`}><ChevronLeft className="w-4 h-4" /></button>
        <div className="flex gap-2">
           <select className="bg-transparent outline-none cursor-pointer" value={currentMonth} onChange={(e)=>setCurrentMonth(parseInt(e.target.value))}>
             {MONTHS.map((m, i) => <option key={m} value={i} className={darkMode ? 'bg-gray-800 text-white' : 'bg-white'}>{m}</option>)}
           </select>
           <input type="number" className="bg-transparent outline-none w-12 text-center" value={currentYear} onChange={(e)=>setCurrentYear(parseInt(e.target.value))} />
        </div>
        <button onClick={() => changeMonth(1)} className={`hover:bg-black/10 p-0.5 rounded`}><ChevronRight className="w-4 h-4" /></button>
      </div>
      <div className={`p-2 ${theme.bgPanel}`}>
        <div className={`grid grid-cols-7 text-center text-[9px] font-bold ${darkMode ? 'text-[#3b82f6]' : 'text-[#fbc26a]'} mb-1`}>
          {weekDays.map((d, i) => <div key={`wd-${i}`}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 text-center text-[10px] gap-y-1">
          {days.map((d, i) => {
            const dateStr = d ? formatMyDate(d, currentMonth, currentYear) : null;
            const noteData = dateStr ? notes[dateStr] : null;
            const isToday = d === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear();

            return (
              <div 
                key={`day-${i}`} 
                onDoubleClick={() => d && onDoubleTapDay(d, currentMonth, currentYear)}
                title={noteData?.text ? `Note: ${noteData.text}` : d ? 'Double click to add note' : ''}
                className={`w-6 h-6 mx-auto flex flex-col items-center justify-center rounded-sm relative
                  ${noteData ? noteData.color : ''} 
                  ${isToday && !noteData ? (darkMode ? 'bg-[#3b82f6] text-white' : 'bg-[#a6eedf] text-[#1c6b5d] font-bold') : ''}
                  ${d && !noteData ? `${theme.textMuted} ${darkMode ? 'hover:bg-[#1f2b45]' : 'hover:bg-[#e6fcfa]'} cursor-pointer font-medium` : ''}
                  ${noteData ? 'text-gray-800 font-bold cursor-pointer shadow-sm' : ''}
                `}
              >
                {d || ''}
                {noteData?.text && <div className="absolute bottom-0 w-full text-center text-[5px] truncate px-0.5 font-bold opacity-80 text-gray-900 mix-blend-multiply">{noteData.text}</div>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}

// Full Keyboard Interactive DatePickerModal
function DatePickerModal({ onClose, onSelectDate, darkMode, currentDateStr }) {
  const parsed = parseMyDate(currentDateStr);
  const initM = parsed ? parsed.getMonth() : new Date().getMonth();
  const initY = parsed ? parsed.getFullYear() : new Date().getFullYear();
  
  const [fD, setFD] = useState(parsed || new Date());
  const vM = fD.getMonth();
  const vY = fD.getFullYear();
  
  const daysInMonth = new Date(vY, vM + 1, 0).getDate();
  const firstDay = new Date(vY, vM, 1).getDay();
  const days = Array.from({ length: firstDay }, () => null).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));
  
  useEffect(() => {
    const el = document.getElementById('date-picker-modal');
    if(el) el.focus();
  }, []);

  const handleKeyDown = (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape', ' '].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        const newD = new Date(fD);
        if (e.key === 'ArrowRight') newD.setDate(newD.getDate() + 1);
        if (e.key === 'ArrowLeft') newD.setDate(newD.getDate() - 1);
        if (e.key === 'ArrowUp') newD.setDate(newD.getDate() - 7);
        if (e.key === 'ArrowDown') newD.setDate(newD.getDate() + 7);
        if (e.key === 'Enter' || e.key === ' ') { onSelectDate(fD.getDate(), fD.getMonth(), fD.getFullYear()); return; }
        if (e.key === 'Escape') { onClose(); return; }
        setFD(newD);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
         id="date-picker-modal"
         tabIndex={0}
         onKeyDown={handleKeyDown}
         className={`${darkMode ? 'bg-[#111827] border border-[#1f2b45] text-gray-200' : 'bg-white text-gray-800'} rounded-xl shadow-2xl p-4 w-[280px] outline-none focus:ring-4 focus:ring-blue-500`} 
         onClick={e => e.stopPropagation()}
      >
         
         <div className={`flex justify-between items-center text-sm font-bold mb-4 ${darkMode ? 'text-[#3b82f6]' : 'text-teal-800'}`}>
            <button onClick={() => { const nd = new Date(fD); nd.setMonth(nd.getMonth() - 1); setFD(nd); }} className={`p-1.5 ${darkMode ? 'hover:bg-[#1f2b45]' : 'hover:bg-gray-100'} rounded`}><ChevronLeft className="w-4 h-4"/></button>
            <div className="flex gap-1 items-center bg-black/5 rounded px-2 py-1">
               <select className="bg-transparent outline-none cursor-pointer text-center" value={vM} onChange={(e)=> { const nd = new Date(fD); nd.setMonth(parseInt(e.target.value)); setFD(nd); }}>
                 {MONTHS.map((month, i) => <option key={month} value={i} className={darkMode ? 'bg-gray-800 text-white' : 'bg-white'}>{month}</option>)}
               </select>
               <input type="number" className="bg-transparent outline-none w-14 text-center" value={vY} onChange={(e)=> { const nd = new Date(fD); nd.setFullYear(parseInt(e.target.value)); setFD(nd); }} />
            </div>
            <button onClick={() => { const nd = new Date(fD); nd.setMonth(nd.getMonth() + 1); setFD(nd); }} className={`p-1.5 ${darkMode ? 'hover:bg-[#1f2b45]' : 'hover:bg-gray-100'} rounded`}><ChevronRight className="w-4 h-4"/></button>
         </div>
         
         <div className="grid grid-cols-7 text-center text-xs gap-1">
            {['S','M','T','W','T','F','S'].map((d,i)=><div key={`hd-${i}`} className={`font-bold mb-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{d}</div>)}
            {days.map((d, i) => {
              const isSelected = d === fD.getDate();
              return (
                <div 
                  key={`dp-${i}`} 
                  onClick={() => d && onSelectDate(d, vM, vY)}
                  className={`w-7 h-7 mx-auto flex items-center justify-center rounded font-medium cursor-pointer transition-colors 
                    ${d ? (darkMode ? 'hover:bg-[#3b82f6] hover:text-white text-gray-300' : 'hover:bg-teal-500 hover:text-white text-gray-700') : ''}
                    ${isSelected ? (darkMode ? 'ring-2 ring-[#3b82f6] bg-[#3b82f6] text-white font-bold' : 'ring-2 ring-teal-500 bg-teal-500 text-white font-bold') : ''}
                  `}
                >
                  {d || ''}
                </div>
              );
            })}
         </div>
         <div className={`mt-3 text-[10px] text-center ${darkMode ? 'text-gray-500' : 'text-gray-400'} font-semibold italic`}>Use Arrow Keys to navigate. Enter to Select.</div>
      </div>
    </div>
  )
}

function NoteModal({ dateStr, currentNote, onSave, onClose, darkMode }) {
  const [text, setText] = useState(currentNote?.text || '');
  const [color, setColor] = useState(currentNote?.color || COLOR_PALETTE[0].hex);

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className={`${darkMode ? 'bg-[#111827] border border-[#1f2b45]' : 'bg-white'} rounded-xl shadow-2xl p-5 w-full max-w-sm`}>
         <h3 className={`font-bold ${darkMode ? 'text-gray-200' : 'text-gray-800'} mb-1`}>Add Note for {dateStr}</h3>
         <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-4`}>Set an exam, meeting, or priority for this specific date.</p>
         
         <input 
           autoFocus
           type="text" 
           value={text} 
           onChange={e => setText(e.target.value)} 
           placeholder="E.g. Math Exam..." 
           className={`w-full border ${darkMode ? 'border-[#1f2b45] bg-[#1a2438] text-gray-200 placeholder-gray-500' : 'border-gray-200 bg-white text-gray-800'} rounded p-2 text-sm mb-4 outline-none focus:ring-2 focus:ring-blue-400`}
         />
         
         <div className="mb-4">
           <label className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-2 block font-medium`}>Background Color:</label>
           <div className="flex flex-wrap gap-2">
              {COLOR_PALETTE.map(c => (
                <button 
                  key={c.name} 
                  onClick={() => setColor(c.hex)}
                  className={`w-6 h-6 rounded ${c.hex} border-2 ${color === c.hex ? (darkMode ? 'border-white scale-110' : 'border-gray-800 scale-110') : 'border-transparent'}`} 
                />
              ))}
              <button 
                onClick={() => setColor('')}
                className={`w-6 h-6 rounded ${darkMode ? 'bg-[#1a2438] border-[#1f2b45]' : 'bg-gray-100 border-gray-200'} border-2 flex items-center justify-center text-[10px] ${darkMode ? 'text-gray-500' : 'text-gray-400'} ${color === '' ? (darkMode ? 'border-white scale-110' : 'border-gray-800 scale-110') : 'border-transparent'}`} 
              >
                 <X className="w-3 h-3"/>
              </button>
           </div>
         </div>

         <div className="flex gap-2 justify-end">
           <button onClick={onClose} className={`px-4 py-1.5 rounded ${darkMode ? 'bg-[#1f2b45] hover:bg-[#2c3e5d] text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'} text-xs font-bold`}>Cancel</button>
           <button onClick={() => onSave({ text, color })} className={`px-4 py-1.5 rounded ${darkMode ? 'bg-[#3b82f6] hover:bg-[#2563eb] text-white' : 'bg-[#a6eedf] hover:bg-[#8fdad5] text-[#1c6b5d]'} text-xs font-bold`}>Save Note</button>
         </div>
      </div>
    </div>
  )
}

function CategoryModal({ categories, setCategories, onClose, darkMode }) {
  const [newCatName, setNewCatName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_PALETTE[0]);

  const handleAdd = () => {
    if (!newCatName.trim()) return;
    const newCat = {
      id: Date.now().toString(),
      name: newCatName.trim(),
      color: selectedColor.hex,
      textColor: selectedColor.text,
      lightBg: selectedColor.light,
      darkBg: selectedColor.darkBg,
      darkText: selectedColor.darkText,
      darkBorder: selectedColor.darkBorder
    };
    setCategories([...categories, newCat]);
    setNewCatName('');
  };

  const handleDelete = (id) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className={`${darkMode ? 'bg-[#111827] border border-[#1f2b45]' : 'bg-white'} rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col`}>
        <div className={`${darkMode ? 'bg-[#8b5cf6] text-white' : 'bg-[#ffcd7a] text-[#8a5b1c]'} p-4 flex justify-between items-center`}>
          <h2 className="text-sm font-bold tracking-widest">MANAGE CATEGORIES</h2>
          <button onClick={onClose} className={`hover:bg-black/10 p-1 rounded ${darkMode ? 'text-white' : 'text-[#8a5b1c]'}`}><X className="w-4 h-4"/></button>
        </div>
        
        <div className={`p-5 flex-1 overflow-auto ${darkMode ? 'bg-[#0b1120]' : 'bg-gray-50'}`}>
          <div className={`mb-6 p-4 rounded-xl shadow-sm border ${darkMode ? 'bg-[#111827] border-[#1f2b45]' : 'bg-white border-gray-100'}`}>
            <h3 className={`text-xs font-bold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Add New</h3>
            <input 
              type="text" 
              placeholder="Name..."
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              className={`w-full border ${darkMode ? 'border-[#1f2b45] bg-[#1a2438] text-gray-200' : 'border-gray-200 bg-white'} rounded px-2 py-1.5 mb-3 text-xs focus:ring-1 ${darkMode ? 'focus:ring-indigo-400' : 'focus:ring-[#ffcd7a]'} outline-none`}
            />
            <div className="mb-3">
              <div className="flex flex-wrap gap-1.5">
                {COLOR_PALETTE.map(c => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`w-5 h-5 rounded-sm ${c.hex} border-2 ${selectedColor.name === c.name ? (darkMode ? 'border-white scale-110' : 'border-gray-600 scale-110') : 'border-transparent'}`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
            <button 
              onClick={handleAdd}
              disabled={!newCatName.trim()}
              className={`w-full ${darkMode ? 'bg-[#8b5cf6] hover:bg-[#7c3aed] text-white' : 'bg-[#ffcd7a] hover:bg-[#e0b46a] text-[#8a5b1c]'} disabled:opacity-50 py-1.5 rounded font-bold text-xs transition-colors flex justify-center items-center gap-1`}
            >
              <Plus className="w-3 h-3"/> Add
            </button>
          </div>

          <div>
             <h3 className={`text-xs font-bold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Existing</h3>
             <div className="space-y-1.5">
               {categories.map(c => (
                 <div key={c.id} className={`flex justify-between items-center p-2 rounded border shadow-sm ${darkMode ? 'bg-[#111827] border-[#1f2b45] text-gray-300' : 'bg-white border-gray-100'}`}>
                   <div className="flex items-center gap-2">
                     <div className={`w-3 h-3 rounded-sm ${c.color}`}></div>
                     <span className="font-medium text-xs">{c.name}</span>
                   </div>
                   <button onClick={() => handleDelete(c.id)} className="text-[#ffa6a6] hover:text-red-500 p-0.5 rounded">
                     <X className="w-3 h-3"/>
                   </button>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}