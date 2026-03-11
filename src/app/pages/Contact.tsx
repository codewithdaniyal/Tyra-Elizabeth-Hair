import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, CreditCard, Coffee, Bus, Check } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { mockOpeningHours, salonInfo } from '../data/mockData';
import { format } from 'date-fns';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const today = format(new Date(), 'EEEE');

  const onSubmit = async (data: ContactFormData) => {
    console.log('Contact form submitted:', data);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-cream to-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Get in Touch
            </h1>
            <div className="w-24 h-1 bg-copper mx-auto mb-6" />
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              We'd love to hear from you. Visit us in Stockport or send us a message.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left - Salon Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-3xl text-espresso mb-8"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {salonInfo.name}
              </h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-copper/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-copper" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-espresso mb-1">Address</h3>
                    <p className="text-taupe">
                      {salonInfo.address.street}
                      <br />
                      {salonInfo.address.area}, {salonInfo.address.city}
                      <br />
                      {salonInfo.address.postcode}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-copper/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-copper" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-espresso mb-1">Phone</h3>
                    <a
                      href={`tel:${salonInfo.phone}`}
                      className="text-taupe hover:text-copper transition-colors"
                    >
                      {salonInfo.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-copper/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-copper" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-espresso mb-1">Email</h3>
                    <a
                      href={`mailto:${salonInfo.email}`}
                      className="text-taupe hover:text-copper transition-colors"
                    >
                      {salonInfo.email}
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-copper/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-copper" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-espresso mb-3">Opening Hours</h3>
                    <div className="space-y-2">
                      {mockOpeningHours.map((hours) => (
                        <div
                          key={hours.id}
                          className={`flex justify-between text-sm py-2 px-3 rounded-lg ${
                            hours.day_of_week === today
                              ? 'bg-copper/10 border-l-4 border-copper font-medium'
                              : ''
                          }`}
                        >
                          <span className={hours.day_of_week === today ? 'text-copper' : 'text-espresso'}>
                            {hours.day_of_week}
                          </span>
                          <span className={hours.is_closed ? 'text-taupe' : 'text-espresso'}>
                            {hours.is_closed
                              ? 'Closed'
                              : `${hours.open_time} - ${hours.close_time}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Transport */}
                <div className="bg-cream-dark rounded-xl p-6">
                  <h3 className="font-semibold text-espresso mb-3">How to Find Us</h3>
                  <p className="text-taupe text-sm">{salonInfo.transport}</p>
                </div>

                {/* Amenities */}
                <div className="bg-cream-dark rounded-xl p-6">
                  <h3 className="font-semibold text-espresso mb-4">What We Offer</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm text-taupe">
                      <CreditCard className="w-4 h-4 text-copper" />
                      Cash & Card
                    </div>
                    <div className="flex items-center gap-2 text-sm text-taupe">
                      <Coffee className="w-4 h-4 text-copper" />
                      Free Refreshments
                    </div>
                    <div className="flex items-center gap-2 text-sm text-taupe">
                      <Bus className="w-4 h-4 text-copper" />
                      Near Bus Stop
                    </div>
                    <div className="flex items-center gap-2 text-sm text-taupe">
                      <MapPin className="w-4 h-4 text-copper" />
                      Free Parking
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-xl p-8 shadow-md">
                <h2
                  className="text-2xl text-espresso mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Send Us a Message
                </h2>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-copper/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-copper" />
                    </div>
                    <h3 className="text-xl font-semibold text-espresso mb-2">
                      Thanks for reaching out!
                    </h3>
                    <p className="text-taupe">We'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-espresso mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        {...register('name', { required: 'Name is required' })}
                        className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-espresso mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address',
                          },
                        })}
                        className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all"
                        placeholder="your.email@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-espresso mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        {...register('message', {
                          required: 'Message is required',
                          minLength: { value: 10, message: 'Message must be at least 10 characters' },
                        })}
                        rows={6}
                        className="w-full px-4 py-3 bg-cream-dark border border-taupe/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper transition-all resize-none"
                        placeholder="How can we help you?"
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-lg"
                    >
                      Send Enquiry
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-12 shadow-md text-center"
          >
            <div className="w-20 h-20 bg-copper/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-10 h-10 text-copper" />
            </div>
            <h3
              className="text-2xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Visit Us in Stockport
            </h3>
            <p className="text-taupe mb-6">
              {salonInfo.address.street}, {salonInfo.address.area}
              <br />
              {salonInfo.address.city}, {salonInfo.address.postcode}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${salonInfo.address.street}, ${salonInfo.address.city}, ${salonInfo.address.postcode}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-lg"
            >
              Get Directions →
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
