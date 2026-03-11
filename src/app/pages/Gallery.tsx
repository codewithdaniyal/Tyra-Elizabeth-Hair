import { motion } from 'motion/react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Gallery() {
  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1672789096234-e0702f040503?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwaGFpciUyMHNhbG9uJTIwYmxvbmRlJTIwaGlnaGxpZ2h0c3xlbnwxfHx8fDE3NzMyNTI1OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Elegant blonde highlights',
      category: 'Highlights',
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1701064855115-054e55f59a16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYWlyZHJlc3NlciUyMHN0eWxpbmclMjB3b21hbnxlbnwxfHx8fDE3NzMyNTI1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional styling service',
      category: 'Styling',
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1653241625670-3a1e643464ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBoYWlyJTIwY29sb3IlMjB0cmFuc2Zvcm1hdGlvbnxlbnwxfHx8fDE3NzMyNTI1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Hair color transformation',
      category: 'Colour',
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1767953802241-0c4876b84c2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWxvbiUyMGhhaXIlMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzczMjUyNTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Luxury hair treatment',
      category: 'Treatments',
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1580027297283-d4a06e2a7ac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoYWlyY3V0JTIwc2hvcnQlMjBoYWlyJTIwd29tYW58ZW58MXx8fHwxNzczMjUyNTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Modern short haircut',
      category: 'Haircuts',
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1765490372652-13e7ce0f5dbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxheWFnZSUyMGhhaXIlMjBjb2xvciUyMGJydW5ldHRlfGVufDF8fHx8MTc3MzI1MjU5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Balayage hair color',
      category: 'Balayage',
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1636871400631-dcf00cda6421?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwY29sb3JpbmclMjBiYWxheWFnZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzMyNTIzNTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional hair coloring',
      category: 'Colour',
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1660420235034-4ea60f41f809?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYXV0aWZ1bCUyMGhhaXJzdHlsZSUyMGJsb25kZXxlbnwxfHx8fDE3NzMyNTIzNTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Beautiful blonde hairstyle',
      category: 'Styling',
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1761931403671-d020a14928d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYWlyc3R5bGlzdCUyMGN1dHRpbmclMjBoYWlyfGVufDF8fHx8MTc3MzI1MjM1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Professional hair cutting',
      category: 'Haircuts',
    },
  ];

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
              Our Work
            </h1>
            <div className="w-24 h-1 bg-copper mx-auto mb-6" />
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              Browse our portfolio of transformations and get inspired for your next look.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative aspect-square overflow-hidden rounded-xl shadow-md cursor-pointer"
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-copper/90 text-white text-sm font-medium rounded-full mb-2">
                      {image.category}
                    </span>
                    <p className="text-white text-sm">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-lg text-taupe mb-6">
              Ready to transform your hair?
            </p>
            <a
              href="/book"
              className="inline-block px-8 py-4 bg-copper text-white rounded-lg font-medium hover:bg-opacity-90 transition-all hover:shadow-xl"
            >
              Book Your Appointment
            </a>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 bg-espresso">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2
              className="text-3xl sm:text-4xl text-white mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Follow Our Journey
            </h2>
            <p className="text-taupe mb-8">
              See our latest work and hair inspiration on social media.
            </p>
            <div className="inline-flex gap-4">
              <span className="px-6 py-3 bg-copper/20 text-copper border border-copper/30 rounded-lg font-medium">
                @tyraelizabethhair
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
