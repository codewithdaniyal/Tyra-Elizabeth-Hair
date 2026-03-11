import { Clock } from 'lucide-react';
import { generateTimeSlots } from '../../data/mockData';

interface TimeSlotPickerProps {
  date: Date;
  duration: number;
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
}

export default function TimeSlotPicker({
  date,
  duration,
  selectedTime,
  onTimeSelect,
}: TimeSlotPickerProps) {
  const slots = generateTimeSlots(date, duration);

  if (slots.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 border border-taupe/10 text-center">
        <Clock className="w-12 h-12 text-taupe mx-auto mb-4" />
        <p className="text-taupe">No available time slots for this date.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-taupe/10">
      <h3 className="text-lg font-semibold text-espresso mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-copper" />
        Available Times
      </h3>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {slots.map((slot) => (
          <button
            key={slot}
            onClick={() => onTimeSelect(slot)}
            className={`
              py-3 px-2 rounded-lg font-medium text-sm transition-all
              ${
                selectedTime === slot
                  ? 'bg-copper text-white shadow-md'
                  : 'bg-cream-dark text-taupe hover:bg-copper hover:text-white'
              }
            `}
          >
            {slot}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-taupe">
        All times are displayed in local time. Your appointment will last approximately {duration}{' '}
        minutes.
      </p>
    </div>
  );
}
