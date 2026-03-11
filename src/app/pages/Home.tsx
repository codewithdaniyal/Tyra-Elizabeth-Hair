import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Scissors, Star, Calendar, ChevronDown, Clock, Tag } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import StarRating from '../components/ui/StarRating';
import BackToTop from '../components/ui/BackToTop';
import { mockServices, mockReviews, mockOpeningHours } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Home() {
  // Get featured services (first 4 non-addon services)
  const featuredServices = mockServices
    .filter((s) => !s.is_addon && s.is_active)
    .slice(0, 4);

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className= "min-h-screen" >
    <Navbar />

  {/* Hero Section */ }
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden" >
    {/* Gradient Background */ }
    < div className = "absolute inset-0 bg-gradient-to-br from-espresso via-espresso to-copper/30" />

      {/* Decorative SVG */ }
      < div className = "absolute inset-0 opacity-10" >
        <svg className="w-full h-full" viewBox = "0 0 1000 1000" >
          <path
              d="M 200 300 Q 300 200 400 300 T 600 300"
  stroke = "#B5541A"
  strokeWidth = "2"
  fill = "none"
  opacity = "0.3"
    />
    <circle cx="150" cy = "150" r = "3" fill = "#B5541A" opacity = "0.5" />
      <circle cx="850" cy = "200" r = "2" fill = "#C9924A" opacity = "0.5" />
        <circle cx="800" cy = "800" r = "4" fill = "#B5541A" opacity = "0.4" />
          </svg>
          </div>

  {/* Content */ }
  <motion.div
          initial="hidden"
  animate = "visible"
  variants = { staggerContainer }
  className = "relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
    >
    <motion.h1
            variants={ fadeUp }
  className = "text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6"
  style = {{ fontFamily: 'var(--font-heading)' }
}
          >
  Your Hair, Your Story —<br />
    < span className = "italic text-copper" > Told Brilliantly.</span>
      </motion.h1>

      < motion.p variants = { fadeUp } className = "text-lg sm:text-xl text-taupe max-w-2xl mx-auto mb-8" >
        Expert cuts and colour in the heart of Stockport.Book your one - to - one experience
today.
          </motion.p>

  < motion.div variants = { fadeUp } className = "flex flex-col sm:flex-row gap-4 justify-center mb-8" >
    <Link
              to="/book"
className = "px-8 py-4 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-2xl text-lg"
  >
  Book Your Appointment
    </Link>
    < Link
to = "/services"
className = "px-8 py-4 bg-transparent text-white border-2 border-white rounded-lg font-medium hover:bg-white hover:text-espresso transition-all text-lg"
  >
  View Services
    </Link>
    </motion.div>

    < motion.div
variants = { fadeUp }
className = "inline-flex items-center gap-2 px-4 py-2 bg-caramel/20 backdrop-blur-sm rounded-full border border-caramel/30"
  >
  <StarRating rating={ 5 } size = "sm" />
    <span className="text-caramel font-medium" > 5.0 · { mockReviews.length } Reviews </span>
      </motion.div>

      </motion.div>

{/* Scroll Indicator - Positioned relative to section, not content div, to prevent overlap */ }
<motion.div
          initial={ { opacity: 0, y: -20 } }
animate = {{ opacity: 1, y: 0 }}
transition = {{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
className = "absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
  >
  <ChevronDown className="w-8 h-8 text-caramel" />
    </motion.div>
    </section>

{/* About Strip */ }
<section className="py-16 bg-cream" >
  <motion.div
          initial="hidden"
whileInView = "visible"
viewport = {{ once: true, margin: '-100px' }}
variants = { staggerContainer }
className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  >
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8" >
    <motion.div variants={ fadeUp } className = "text-center" >
      <div className="w-16 h-16 bg-copper/10 rounded-full flex items-center justify-center mx-auto mb-4" >
        <Scissors className="w-8 h-8 text-copper" />
          </div>
          < h3 className = "text-2xl font-bold text-espresso mb-2" style = {{ fontFamily: 'var(--font-heading)' }}>
            Expert Cuts & Colour
              </h3>
              < p className = "text-taupe" > Premium styling and colouring services tailored to you </p>
                </motion.div>

                < motion.div variants = { fadeUp } className = "text-center" >
                  <div className="w-16 h-16 bg-caramel/10 rounded-full flex items-center justify-center mx-auto mb-4" >
                    <Star className="w-8 h-8 text-caramel" />
                      </div>
                      < h3 className = "text-2xl font-bold text-espresso mb-2" style = {{ fontFamily: 'var(--font-heading)' }}>
                        5 - Star Rated Salon
                          </h3>
                          < p className = "text-taupe" > Trusted by clients across Stockport </p>
                            </motion.div>

                            < motion.div variants = { fadeUp } className = "text-center" >
                              <div className="w-16 h-16 bg-copper/10 rounded-full flex items-center justify-center mx-auto mb-4" >
                                <Calendar className="w-8 h-8 text-copper" />
                                  </div>
                                  < h3 className = "text-2xl font-bold text-espresso mb-2" style = {{ fontFamily: 'var(--font-heading)' }}>
                                    Easy Online Booking
                                      </h3>
                                      < p className = "text-taupe" > Book your appointment in less than 2 minutes </p>
                                        </motion.div>
                                        </div>
                                        </motion.div>
                                        </section>

{/* Services Preview */ }
<section className="py-20 bg-cream-dark" >
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" >
    <motion.div
            initial="hidden"
whileInView = "visible"
viewport = {{ once: true, margin: '-100px' }}
variants = { fadeUp }
className = "text-center mb-12"
  >
  <h2
              className="text-3xl sm:text-4xl md:text-5xl text-espresso mb-4"
style = {{ fontFamily: 'var(--font-heading)' }}
            >
  Our Most Loved Services
    </h2>
    < div className = "w-24 h-1 bg-copper mx-auto" />
      </motion.div>

      < motion.div
initial = "hidden"
whileInView = "visible"
viewport = {{ once: true, margin: '-100px' }}
variants = { staggerContainer }
className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
  >
{
  featuredServices.map((service) => (
    <motion.div
                key= { service.id }
                variants = { fadeUp }
                whileHover = {{ y: -8, boxShadow: '0 20px 40px rgba(181, 84, 26, 0.15)' }}
className = "bg-cream rounded-xl p-6 border border-taupe/10 transition-all"
  >
  <h3 className="text-lg font-semibold text-espresso mb-3 min-h-[3.5rem]" >
    { service.name }
    </h3>
    < div className = "flex items-center justify-between mb-4" >
      <div className="flex items-center gap-1 text-sm text-taupe bg-cream-dark px-3 py-1 rounded-full" >
        <Clock className="w-3 h-3" />
          <span>{ service.duration_minutes } min </span>
            </div>
            < div className = "flex items-center gap-1" >
              <Tag className="w-4 h-4 text-copper" />
                <span className="text-2xl font-bold text-copper" style = {{ fontFamily: 'var(--font-heading)' }}>
                      £{ service.price_gbp }
</span>
  </div>
  </div>
  < Link
to = {`/book?service=${service.id}`}
className = "block w-full text-center py-2 text-copper font-medium hover:text-espresso transition-colors group"
  >
  Book This < span className = "inline-block group-hover:translate-x-1 transition-transform" >→</span>
    </Link>
    </motion.div>
            ))}
</motion.div>

  < motion.div
initial = "hidden"
whileInView = "visible"
viewport = {{ once: true }}
variants = { fadeUp }
className = "text-center mt-12"
  >
  <Link
              to="/services"
className = "inline-block px-8 py-3 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-lg"
  >
  View All Services
    </Link>
    </motion.div>
    </div>
    </section>

{/* Reviews Section */ }
<section className="py-20 bg-cream" >
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" >
    <motion.div
            initial="hidden"
whileInView = "visible"
viewport = {{ once: true, margin: '-100px' }}
variants = { fadeUp }
className = "text-center mb-12"
  >
  <h2
              className="text-3xl sm:text-4xl md:text-5xl text-espresso mb-4"
style = {{ fontFamily: 'var(--font-heading)' }}
            >
  What Our Clients Say
    </h2>
    < div className = "w-24 h-1 bg-copper mx-auto" />
      </motion.div>

      < motion.div
initial = "hidden"
whileInView = "visible"
viewport = {{ once: true, margin: '-100px' }}
variants = { staggerContainer }
className = "grid grid-cols-1 md:grid-cols-2 gap-6"
  >
{
  mockReviews.map((review) => (
    <motion.div
                key= { review.id }
                variants = { fadeUp }
                className = "bg-cream-dark rounded-xl p-6 border-l-4 border-copper"
    >
    <div className="mb-4" >
  <StarRating rating={ review.rating } size = "md" />
  </div>
  < p className = "text-espresso mb-4 leading-relaxed" > "{review.body}" </p>
  < div className = "flex items-center justify-between" >
  <div>
  <p className="font-semibold text-espresso" > { review.reviewer_name } </p>
  < p className = "text-sm text-taupe" > { review.service_name } </p>
  </div>
                  {
      review.verified && (
        <span className="text-xs bg-copper/10 text-copper px-3 py-1 rounded-full font-medium">
          Verified
          </span>
                  )
}
  </div>
  </motion.div>
            ))}
</motion.div>
  </div>
  </section>

{/* Booking CTA Banner */ }
<section className="py-20 bg-espresso" >
  <motion.div
          initial="hidden"
whileInView = "visible"
viewport = {{ once: true }}
variants = { staggerContainer }
className = "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
  >
  <motion.h2
            variants={ fadeUp }
className = "text-3xl sm:text-4xl md:text-5xl text-white mb-4"
style = {{ fontFamily: 'var(--font-heading)' }}
          >
  Ready for Your Transformation ?
    </motion.h2>
    < motion.p variants = { fadeUp } className = "text-lg text-taupe mb-8" >
      Book your appointment online — it takes less than 2 minutes.
          </motion.p>
        < motion.div variants = { fadeUp } >
          <Link
              to="/book"
className = "inline-block px-10 py-4 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-2xl text-lg"
  >
  Book Now
    </Link>
    </motion.div>

    < motion.div variants = { fadeUp } className = "mt-12 pt-8 border-t border-taupe/20" >
      <h3 className="text-lg text-cream mb-4" style = {{ fontFamily: 'var(--font-heading)' }}>
        Opening Hours
          </h3>
          < div className = "grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2 text-sm text-taupe max-w-2xl mx-auto" >
          {
            mockOpeningHours.map((hours) => (
              <div key= { hours.id } className = "flex justify-between" >
              <span className="font-medium" > { hours.day_of_week.slice(0, 3) } </span>
              <span>
                    {
                hours.is_closed
                  ? 'Closed'
                  : `${hours.open_time?.slice(0, 5)} - ${hours.close_time?.slice(0, 5)}`
              }
              </span>
              </div>
            ))
          }
            </div>
            </motion.div>
            </motion.div>
            </section>

            < BackToTop />
            <Footer />
            </div>
  );
}