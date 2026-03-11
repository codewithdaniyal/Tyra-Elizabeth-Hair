import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Check, Clock, Tag, ChevronLeft, Calendar as CalendarIcon, Download } from 'lucide-react';
import { format } from 'date-fns';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import BookingSteps from '../components/booking/BookingSteps';
import BookingCalendar from '../components/booking/BookingCalendar';
import TimeSlotPicker from '../components/booking/TimeSlotPicker';
import { mockServices } from '../data/mockData';

interface BookingFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  notes?: string;
}

export default function Book() {
  const [searchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<(typeof mockServices)[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>();

  // Auto-select service if coming from service link
  useEffect(() => {
    const serviceId = searchParams.get('service');
    if (serviceId) {
      const service = mockServices.find((s) => s.id === serviceId);
      if (service) {
        setSelectedService(service);
        setCurrentStep(2);
      }
    }
  }, [searchParams]);

  // Group services for selection
  const servicesByCategory = mockServices.reduce((acc, service) => {
    if (!service.is_active || service.is_addon) return acc;
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, typeof mockServices>);

  const handleServiceSelect = (service: (typeof mockServices)[0]) => {
    setSelectedService(service);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Booking submitted:', {
      ...data,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
    });

    setIsSubmitting(false);
    setBookingComplete(true);
  };

  const generateICS = () => {
    if (!selectedService || !selectedDate || !selectedTime) return;

    const [hours, minutes] = selectedTime.split(':');
    const startDate = new Date(selectedDate);
    startDate.setHours(parseInt(hours), parseInt(minutes));

    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + selectedService.duration_minutes);

    const formatICSDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Tyra Elizabeth Hair//Booking//EN
BEGIN:VEVENT
UID:${Date.now()}@tyraelizabethhair.co.uk
DTSTAMP:${formatICSDate(new Date())}
DTSTART:${formatICSDate(startDate)}
DTEND:${formatICSDate(endDate)}
SUMMARY:${selectedService.name} - Tyra Elizabeth Hair
DESCRIPTION:Your appointment at Tyra Elizabeth Hair
LOCATION:200 Hall Street, Offerton, Stockport, SK1 4JG
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'appointment.ics';
    link.click();
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 shadow-xl border-2 border-copper/20 text-center"
          >
            <div className="w-20 h-20 bg-copper/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-copper" />
            </div>

            <h1
              className="text-3xl sm:text-4xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              You're Booked In!
            </h1>

            <p className="text-taupe mb-8">
              We've received your booking and will send you a confirmation email shortly.
            </p>

            <div className="bg-cream-dark rounded-xl p-6 mb-6 text-left">
              <h3 className="font-semibold text-espresso mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-taupe">Service:</span>
                  <span className="font-medium text-espresso">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe">Date:</span>
                  <span className="font-medium text-espresso">
                    {selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe">Time:</span>
                  <span className="font-medium text-espresso">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe">Duration:</span>
                  <span className="font-medium text-espresso">
                    {selectedService?.duration_minutes} minutes
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-taupe/20">
                  <span className="text-taupe">Price:</span>
                  <span
                    className="text-2xl font-bold text-copper"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    £{selectedService?.price_gbp}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={generateICS}
                className="px-6 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Add to Calendar
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-cream-dark text-espresso rounded-lg font-medium hover:bg-taupe/10 transition-all"
              >
                Book Another
              </button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-dark">
      <Navbar />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Book Your Appointment
            </h1>
            <p className="text-taupe">Complete your booking in just a few simple steps</p>
          </div>

          <BookingSteps currentStep={currentStep} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {/* Step 1: Choose Service */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <h2
                        className="text-2xl text-espresso mb-6"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Choose Your Service
                      </h2>

                      <div className="space-y-6">
                        {Object.entries(servicesByCategory).map(([category, services]) => (
                          <div key={category}>
                            <h3 className="text-sm font-semibold text-taupe mb-3">{category}</h3>
                            <div className="space-y-2">
                              {services.map((service) => (
                                <button
                                  key={service.id}
                                  onClick={() => handleServiceSelect(service)}
                                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                                    selectedService?.id === service.id
                                      ? 'border-copper bg-copper/5'
                                      : 'border-taupe/10 hover:border-copper/30 bg-cream'
                                  }`}
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <h4 className="font-semibold text-espresso mb-1">
                                        {service.name}
                                        {service.hair_length_variant && (
                                          <span className="ml-2 text-xs bg-cream-dark text-taupe px-2 py-0.5 rounded">
                                            {service.hair_length_variant}
                                          </span>
                                        )}
                                      </h4>
                                      <div className="flex items-center gap-4 text-sm text-taupe">
                                        <span className="flex items-center gap-1">
                                          <Clock className="w-3 h-3" />
                                          {service.duration_minutes} min
                                        </span>
                                        <span className="flex items-center gap-1">
                                          <Tag className="w-3 h-3" />£{service.price_gbp}
                                        </span>
                                      </div>
                                    </div>
                                    <div
                                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                        selectedService?.id === service.id
                                          ? 'border-copper bg-copper'
                                          : 'border-taupe/30'
                                      }`}
                                    >
                                      {selectedService?.id === service.id && (
                                        <Check className="w-3 h-3 text-white" />
                                      )}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button
                          onClick={() => setCurrentStep(2)}
                          disabled={!selectedService}
                          className="px-8 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Continue →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Pick Date & Time */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <BookingCalendar selectedDate={selectedDate} onDateSelect={handleDateSelect} />

                    {selectedDate && selectedService && (
                      <TimeSlotPicker
                        date={selectedDate}
                        duration={selectedService.duration_minutes}
                        selectedTime={selectedTime}
                        onTimeSelect={handleTimeSelect}
                      />
                    )}

                    <div className="flex gap-4">
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="px-6 py-3 bg-cream-dark text-espresso rounded-lg font-medium hover:bg-taupe/10 transition-all flex items-center gap-2"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        onClick={() => setCurrentStep(3)}
                        disabled={!selectedDate || !selectedTime}
                        className="flex-1 px-8 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continue →
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Your Details */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <h2
                        className="text-2xl text-espresso mb-6"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Your Details
                      </h2>

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div>
                          <label htmlFor="customer_name" className="block text-sm font-medium text-espresso mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="customer_name"
                            {...register('customer_name', { required: 'Name is required', minLength: 2 })}
                            className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all"
                            placeholder="Enter your full name"
                          />
                          {errors.customer_name && (
                            <p className="mt-1 text-sm text-destructive">{errors.customer_name.message}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="customer_email" className="block text-sm font-medium text-espresso mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="customer_email"
                            {...register('customer_email', {
                              required: 'Email is required',
                              pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address',
                              },
                            })}
                            className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all"
                            placeholder="your.email@example.com"
                          />
                          {errors.customer_email && (
                            <p className="mt-1 text-sm text-destructive">{errors.customer_email.message}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="customer_phone" className="block text-sm font-medium text-espresso mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="customer_phone"
                            {...register('customer_phone', {
                              required: 'Phone number is required',
                              minLength: { value: 10, message: 'Phone number must be at least 10 digits' },
                            })}
                            className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all"
                            placeholder="07123 456789"
                          />
                          {errors.customer_phone && (
                            <p className="mt-1 text-sm text-destructive">{errors.customer_phone.message}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="notes" className="block text-sm font-medium text-espresso mb-2">
                            Notes / Special Requests (Optional)
                          </label>
                          <textarea
                            id="notes"
                            {...register('notes')}
                            rows={4}
                            className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all resize-none"
                            placeholder="Any special requests or information we should know?"
                          />
                        </div>

                        <div className="flex gap-4 pt-4">
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="px-6 py-3 bg-cream-dark text-espresso rounded-lg font-medium hover:bg-taupe/10 transition-all flex items-center gap-2"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 px-8 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Processing...
                              </>
                            ) : (
                              'Confirm Booking'
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sidebar - Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-md sticky top-32">
                <h3
                  className="text-lg text-espresso mb-4 pb-4 border-b border-taupe/10"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Booking Summary
                </h3>

                <div className="space-y-4">
                  {selectedService ? (
                    <div>
                      <p className="text-xs text-taupe mb-1">Service</p>
                      <p className="font-semibold text-espresso">{selectedService.name}</p>
                      {selectedService.hair_length_variant && (
                        <span className="inline-block mt-1 text-xs bg-cream-dark text-taupe px-2 py-0.5 rounded">
                          {selectedService.hair_length_variant} hair
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-taupe">No service selected</p>
                  )}

                  {selectedDate && (
                    <div>
                      <p className="text-xs text-taupe mb-1 flex items-center gap-1">
                        <CalendarIcon className="w-3 h-3" />
                        Date
                      </p>
                      <p className="font-semibold text-espresso">
                        {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                      </p>
                    </div>
                  )}

                  {selectedTime && (
                    <div>
                      <p className="text-xs text-taupe mb-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Time
                      </p>
                      <p className="font-semibold text-espresso">{selectedTime}</p>
                    </div>
                  )}

                  {selectedService && (
                    <>
                      <div>
                        <p className="text-xs text-taupe mb-1">Duration</p>
                        <p className="font-semibold text-espresso">
                          {selectedService.duration_minutes} minutes
                        </p>
                      </div>

                      <div className="pt-4 border-t border-taupe/10">
                        <p className="text-xs text-taupe mb-1">Total Price</p>
                        <p
                          className="text-3xl font-bold text-copper"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          £{selectedService.price_gbp}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
