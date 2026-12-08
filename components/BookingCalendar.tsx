import React, { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

const timeSlots = ['09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM'];
const services = ['Haircut', 'Beard trim', 'Signature grooming'];
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const isSameDay = (first: Date, second: Date) =>
  first.getFullYear() === second.getFullYear() &&
  first.getMonth() === second.getMonth() &&
  first.getDate() === second.getDate();

const BookingCalendar: React.FC = () => {
  const today = new Date();
  const [visibleMonth, setVisibleMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(today);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState(services[0]);
  const [previewMessage, setPreviewMessage] = useState('');

  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const calendarStart = new Date(monthStart);
  calendarStart.setDate(monthStart.getDate() - monthStart.getDay());
  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart);
    date.setDate(calendarStart.getDate() + index);
    return date;
  });
  const monthLabel = visibleMonth.toLocaleDateString('en', { month: 'long', year: 'numeric' });

  const changeMonth = (amount: number) => {
    setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + amount, 1));
    setSelectedDate(null);
    setSelectedTime(null);
    setPreviewMessage('');
  };

  const submitPreview = () => {
    if (!selectedDate || !selectedTime) return;
    const dateLabel = selectedDate.toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' });
    setPreviewMessage(`Preview: ${selectedService} on ${dateLabel} at ${selectedTime}. This does not reserve an appointment.`);
  };

  return (
    <section id="book" className="min-h-screen scroll-mt-24 bg-[#EFECE6] px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 md:mb-20">
          <span className="block text-xs font-sans tracking-[0.3em] text-charcoal mb-4 uppercase">
            Make time for yourself
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-obsidian leading-tight">
            Book an <span className="italic">appointment.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed mt-6 max-w-xl">
            Choose a service, day, and time to preview a visit. We’ll confirm availability with you directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] bg-white border border-charcoal/10 shadow-sm">
          <div className="p-6 md:p-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="font-sans text-xs tracking-widest uppercase text-charcoal/50 mb-2">Select a date</p>
                <h3 className="font-serif text-2xl text-obsidian">{monthLabel}</h3>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month" className="p-3 border border-charcoal/10 text-charcoal hover:bg-eggshell transition-colors">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" onClick={() => changeMonth(1)} aria-label="Next month" className="p-3 border border-charcoal/10 text-charcoal hover:bg-eggshell transition-colors">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 mb-2">
              {weekdays.map((day) => (
                <div key={day} className="py-3 text-center font-sans text-[10px] tracking-widest uppercase text-charcoal/50">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {calendarDays.map((date) => {
                const inVisibleMonth = date.getMonth() === visibleMonth.getMonth();
                const isPast = new Date(date.getFullYear(), date.getMonth(), date.getDate()) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                const isSelected = selectedDate !== null && isSameDay(date, selectedDate);
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    disabled={!inVisibleMonth || isPast}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelectedTime(null);
                      setPreviewMessage('');
                    }}
                    aria-label={date.toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
                    aria-pressed={isSelected}
                    className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full font-sans text-sm transition-colors md:h-12 md:w-12 ${
                      isSelected
                        ? 'bg-obsidian text-eggshell'
                        : inVisibleMonth && !isPast
                          ? 'text-charcoal hover:bg-eggshell'
                          : 'text-charcoal/20 cursor-not-allowed'
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="border-t lg:border-t-0 lg:border-l border-charcoal/10 bg-eggshell/50 p-6 md:p-10">
            <label className="block font-sans text-xs tracking-widest uppercase text-charcoal mb-8">
              Select a service
              <select
                value={selectedService}
                onChange={(event) => {
                  setSelectedService(event.target.value);
                  setPreviewMessage('');
                }}
                className="mt-3 w-full border border-charcoal/10 bg-white px-4 py-4 text-sm normal-case tracking-normal text-charcoal outline-none focus:border-charcoal/40"
              >
                {services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>

            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={15} className="text-charcoal/60" />
                <p className="font-sans text-xs tracking-widest uppercase text-charcoal">Available times</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    disabled={!selectedDate}
                    onClick={() => {
                      setSelectedTime(time);
                      setPreviewMessage('');
                    }}
                    aria-pressed={selectedTime === time}
                    className={`border px-3 py-3 font-sans text-xs transition-colors ${
                      selectedTime === time
                        ? 'border-obsidian bg-obsidian text-eggshell'
                        : selectedDate
                          ? 'border-charcoal/15 bg-white text-charcoal hover:border-charcoal'
                          : 'border-charcoal/10 bg-white text-charcoal/30 cursor-not-allowed'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={!selectedDate || !selectedTime}
              onClick={submitPreview}
              className="flex w-full items-center justify-center gap-3 bg-obsidian px-6 py-4 font-sans text-xs font-bold tracking-widest uppercase text-eggshell transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:bg-charcoal/30"
            >
              <CalendarDays size={16} />
              Preview appointment
            </button>
            <p className="font-sans text-xs leading-relaxed text-charcoal/50 mt-4">
              Mockup only — no appointment is booked or sent to a location.
            </p>
            {previewMessage && (
              <p role="status" className="font-sans text-sm leading-relaxed text-charcoal mt-4">
                {previewMessage}
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BookingCalendar;
