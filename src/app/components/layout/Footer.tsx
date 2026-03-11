import { Link } from 'react-router';
import { Scissors, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left - Logo & Address */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="w-5 h-5 text-copper" />
              <span
                className="text-xl italic text-copper"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Tyra Elizabeth Hair
              </span>
            </div>
            <div className="space-y-2 text-sm text-taupe">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p>
                  200 Hall Street, Offerton
                  <br />
                  Stockport, SK1 4JG
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <p>0161 123 4567</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <p>hello@tyraelizabethhair.co.uk</p>
              </div>
            </div>
          </div>

          {/* Center - Navigation */}
          <div>
            <h3
              className="text-lg mb-4 text-cream"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-sm text-taupe hover:text-copper transition-colors"
              >
                Home
              </Link>
              <Link
                to="/services"
                className="text-sm text-taupe hover:text-copper transition-colors"
              >
                Services
              </Link>
              <Link
                to="/book"
                className="text-sm text-taupe hover:text-copper transition-colors"
              >
                Book Appointment
              </Link>
              <Link
                to="/gallery"
                className="text-sm text-taupe hover:text-copper transition-colors"
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className="text-sm text-taupe hover:text-copper transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Right - Payment & Info */}
          <div>
            <h3
              className="text-lg mb-4 text-cream"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Payment Options
            </h3>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 text-sm text-taupe">
                <span className="px-3 py-1 bg-taupe/20 rounded">Cash</span>
                <span className="px-3 py-1 bg-taupe/20 rounded">Card</span>
                <span className="px-3 py-1 bg-taupe/20 rounded">Debit</span>
              </div>
              <p className="text-sm text-taupe mt-4">
                Free refreshments · Close to bus stop
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-taupe/20 text-center">
          <p className="text-sm text-taupe">
            © {currentYear} Tyra Elizabeth Hair. Built with love in Stockport.
          </p>
        </div>
      </div>
    </footer>
  );
}
