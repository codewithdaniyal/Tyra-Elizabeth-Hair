import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mockOpeningHours } from '../../data/mockData';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  isToday,
  isBefore,
  startOfToday,
  addMonths,
  subMonths,
} from 'date-fns';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

export default function BookingCalendar({ selectedDate, onDateSelect }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = startOfToday();

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get the day of week for the first day (0 = Sunday)
  const firstDayOfMonth = monthStart.getDay();

  // Check if a day is available (not closed and not in the past)
  const isDayAvailable = (date: Date) => {
    if (isBefore(date, today)) return false;

    const dayName = format(date, 'EEEE');
    const hours = mockOpeningHours.find((h) => h.day_of_week === dayName);

    return hours ? !hours.is_closed : false;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-taupe/10">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-cream-dark rounded-lg transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5 text-espresso" />
        </button>
        <h3 className="text-lg font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-cream-dark rounded-lg transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5 text-espresso" />
        </button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-taupe py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty cells for days before month starts */}
        {Array.from({ length: firstDayOfMonth }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}

        {/* Days of the month */}
        {daysInMonth.map((day) => {
          const available = isDayAvailable(day);
          const selected = selectedDate && isSameDay(day, selectedDate);
          const today_check = isToday(day);

          return (
            <button
              key={day.toISOString()}
              onClick={() => available && onDateSelect(day)}
              disabled={!available}
              className={`
                aspect-square rounded-lg text-sm font-medium transition-all
                ${
                  selected
                    ? 'bg-copper text-white shadow-md'
                    : available
                    ? 'bg-cream-dark text-espresso hover:bg-copper hover:text-white'
                    : 'bg-transparent text-taupe/30 cursor-not-allowed'
                }
                ${today_check && !selected ? 'ring-2 ring-copper' : ''}
              `}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-taupe/10 flex flex-wrap gap-4 text-xs text-taupe">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-copper rounded" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 ring-2 ring-copper rounded" />
          <span>Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-cream-dark rounded" />
          <span>Available</span>
        </div>
      </div>
    </div>
  );
}
