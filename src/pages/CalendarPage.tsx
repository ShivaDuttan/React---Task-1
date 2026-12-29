import { useState } from 'react';
import { motion } from 'framer-motion';

interface CalendarEvent {
  id: number;
  day: number;
  title: string;
  color: string;
}

const initialEvents: CalendarEvent[] = [
  { id: 1, day: 3, title: 'Design Review', color: 'bg-[#2274a5]' },
  { id: 2, day: 8, title: 'Sprint Planning', color: 'bg-[#32936f]' },
  { id: 3, day: 14, title: 'Client Demo', color: 'bg-[#e83f6f]' },
  { id: 4, day: 19, title: 'Product Sync', color: 'bg-[#ffbf00] text-[#222d33]' },
  { id: 5, day: 25, title: 'Release Launch', color: 'bg-[#2274a5]' },
];

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function CalendarPage() {
  const [month, setMonth] = useState(11);
  const [year, setYear] = useState(2026);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [newTitle, setNewTitle] = useState('');
  const [newDay, setNewDay] = useState(12);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = new Date(year, month, 1).getDay();

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      ...prev,
      { id: Date.now(), day: Math.min(Math.max(1, newDay), daysInMonth), title: newTitle.trim(), color: 'bg-[#2274a5]' },
    ]);
    setNewTitle('');
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Calendar</h3>
        <form onSubmit={addEvent} className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New event title..."
            className="h-9 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#2b3047] text-[#222d33] dark:text-white"
          />
          <input
            type="number"
            min={1}
            max={daysInMonth}
            value={newDay}
            onChange={(e) => setNewDay(Number(e.target.value))}
            className="w-16 h-9 px-2 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#2b3047] text-[#222d33] dark:text-white tabular-nums"
          />
          <button
            type="submit"
            className="h-9 px-4 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
          >
            Add Event
          </button>
        </form>
      </div>

      <div className="silk-card p-5">
        <div className="flex items-center justify-between mb-5">
          <h4 className="text-lg font-semibold text-[#222d33] dark:text-white tabular-nums">
            {months[month]} {year}
          </h4>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevMonth}
              className="px-3 py-1.5 text-sm rounded-md btn-silk-primary cursor-pointer"
            >
              <i className="bi bi-chevron-left" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              className="px-3 py-1.5 text-sm rounded-md btn-silk-primary cursor-pointer"
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 border-t border-s border-[#dee2e6] dark:border-[#3a405c]">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div
              key={d}
              className="py-2.5 px-2 text-center text-xs font-semibold text-[#222d33] dark:text-white bg-[#f6f9fc] dark:bg-[#21273e] border-e border-b border-[#dee2e6] dark:border-[#3a405c]"
            >
              {d}
            </div>
          ))}
          {cells.map((day, i) => {
            const dayEvents = day ? events.filter((e) => e.day === day) : [];
            return (
              <div
                key={i}
                className="min-h-[88px] sm:min-h-[104px] p-1.5 sm:p-2 border-e border-b border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#2b3047]"
              >
                {day && (
                  <>
                    <span className="text-xs font-medium text-[#6d6b77] dark:text-[#c5c8d8] tabular-nums">
                      {day}
                    </span>
                    <div className="mt-1 space-y-1">
                      {dayEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className={`${ev.color} text-white text-[11px] font-medium px-1.5 py-0.5 rounded truncate`}
                        >
                          {ev.title}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
