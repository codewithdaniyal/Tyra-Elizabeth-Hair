import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Home as HomeIcon, Scissors } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cream via-cream-dark to-cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl"
        >
          <div className="mb-8">
            <Scissors className="w-24 h-24 text-copper/20 mx-auto mb-4" />
            <h1
              className="text-6xl sm:text-7xl md:text-8xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              404
            </h1>
            <h2
              className="text-2xl sm:text-3xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Page Not Found
            </h2>
            <p className="text-lg text-taupe mb-8">
              Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-xl"
            >
              <HomeIcon className="w-5 h-5" />
              Back to Home
            </Link>
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cream-dark text-espresso rounded-lg font-medium hover:bg-taupe/10 transition-all"
            >
              Book Appointment
            </Link>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
