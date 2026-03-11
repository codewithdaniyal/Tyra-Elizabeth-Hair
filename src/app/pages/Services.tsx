import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Tag, Sparkles } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { mockServices } from '../data/mockData';

export default function Services() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedLengths, setSelectedLengths] = useState<Record<string, string>>({});

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = ['All'];
    const uniqueCats = new Set<string>();
    mockServices.forEach((service) => {
      const mainCat = service.category.split(' — ')[1] || service.category;
      uniqueCats.add(mainCat);
    });
    return [...cats, ...Array.from(uniqueCats)];
  }, []);

  // Filter services
  const filteredServices = useMemo(() => {
    if (activeFilter === 'All') return mockServices.filter((s) => s.is_active);

    return mockServices.filter((s) => {
      if (!s.is_active) return false;
      return s.category.includes(activeFilter);
    });
  }, [activeFilter]);

  // Group services by name (to handle hair length variants)
  const groupedServices = useMemo(() => {
    const groups: Record<string, typeof mockServices> = {};

    filteredServices.forEach((service) => {
      const key = service.name;
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(service);
    });

    return groups;
  }, [filteredServices]);

  // Separate add-ons and regular services
  const { regularServices, addOnServices } = useMemo(() => {
    const regular: typeof groupedServices = {};
    const addOns: typeof groupedServices = {};

    Object.entries(groupedServices).forEach(([key, services]) => {
      if (services[0].is_addon) {
        addOns[key] = services;
      } else {
        regular[key] = services;
      }
    });

    return { regularServices: regular, addOnServices: addOns };
  }, [groupedServices]);

  const handleLengthSelect = (serviceName: string, variant: string) => {
    setSelectedLengths((prev) => ({
      ...prev,
      [serviceName]: variant,
    }));
  };

  const getDisplayedService = (services: typeof mockServices, serviceName: string) => {
    if (services.length === 1) return services[0];

    const selected = selectedLengths[serviceName];
    if (selected) {
      return services.find((s) => s.hair_length_variant === selected) || services[0];
    }

    return services[0];
  };

  const ServiceCard = ({
    services,
    isAddOn = false,
  }: {
    services: typeof mockServices;
    isAddOn?: boolean;
  }) => {
    const serviceName = services[0].name;
    const hasVariants = services.length > 1 && services[0].hair_length_variant;
    const displayedService = getDisplayedService(services, serviceName);

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        whileHover={{ y: -4 }}
        className={`bg-cream rounded-xl p-6 border transition-all ${
          isAddOn
            ? 'border-caramel/30 hover:border-caramel hover:shadow-lg'
            : 'border-taupe/10 hover:border-copper hover:shadow-xl'
        }`}
      >
        {isAddOn && (
          <div className="inline-block mb-3">
            <span className="text-xs bg-caramel/20 text-caramel px-3 py-1 rounded-full font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Add-On
            </span>
          </div>
        )}

        <h3 className="text-lg font-semibold text-espresso mb-2 min-h-[3rem] leading-tight">
          {displayedService.name}
        </h3>

        <p className="text-sm text-taupe mb-4 leading-relaxed">{displayedService.description}</p>

        {hasVariants && (
          <div className="mb-4">
            <p className="text-xs text-taupe mb-2">Hair Length:</p>
            <div className="flex gap-2">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleLengthSelect(serviceName, service.hair_length_variant!)}
                  className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-all ${
                    (selectedLengths[serviceName] || services[0].hair_length_variant) ===
                    service.hair_length_variant
                      ? isAddOn
                        ? 'bg-caramel text-white'
                        : 'bg-copper text-white'
                      : 'bg-cream-dark text-taupe hover:bg-taupe/10'
                  }`}
                >
                  {service.hair_length_variant?.charAt(0).toUpperCase()}
                  {service.hair_length_variant?.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-4 pt-4 border-t border-taupe/10">
          <div className="flex items-center gap-1.5 text-sm text-taupe bg-cream-dark px-3 py-1.5 rounded-full">
            <Clock className="w-3.5 h-3.5" />
            <span>{displayedService.duration_minutes} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Tag className={`w-4 h-4 ${isAddOn ? 'text-caramel' : 'text-copper'}`} />
            <span
              className={`text-2xl font-bold ${isAddOn ? 'text-caramel' : 'text-copper'}`}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              £{displayedService.price_gbp}
            </span>
          </div>
        </div>

        <Link
          to={`/book?service=${displayedService.id}`}
          className={`block w-full text-center py-2.5 rounded-lg font-medium transition-all group ${
            isAddOn
              ? 'bg-caramel/10 text-caramel hover:bg-caramel hover:text-white'
              : 'bg-copper/10 text-copper hover:bg-copper hover:text-white'
          }`}
        >
          Book This Service{' '}
          <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-cream to-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl text-espresso mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Our Services
            </h1>
            <div className="w-24 h-1 bg-copper mx-auto mb-6" />
            <p className="text-lg text-taupe max-w-2xl mx-auto">
              Expert cuts, colour, and treatments — all tailored to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-40 bg-cream shadow-sm border-b border-taupe/10 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  activeFilter === category
                    ? 'bg-copper text-white shadow-md'
                    : 'bg-cream-dark text-taupe hover:bg-taupe/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {Object.keys(regularServices).length > 0 ? (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {Object.entries(regularServices).map(([name, services]) => (
                  <ServiceCard key={name} services={services} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-lg text-taupe">No services in this category yet.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Add-Ons Section */}
          {Object.keys(addOnServices).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-16"
            >
              <h2
                className="text-2xl sm:text-3xl text-espresso mb-6 flex items-center gap-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Sparkles className="w-6 h-6 text-caramel" />
                Add-Ons
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(addOnServices).map(([name, services]) => (
                  <ServiceCard key={name} services={services} isAddOn />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
