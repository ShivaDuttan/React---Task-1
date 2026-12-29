import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SafeImage } from '../SafeImage';

export interface SlideItem {
  title: string;
  description: string;
  buttonText: string;
  bgColor: string;
}

const bgMap: Record<string, string> = {
  'bg-primary': 'bg-[#2274a5]',
  'bg-success': 'bg-[#32936f]',
  'bg-danger': 'bg-[#e83f6f]',
};

const routeMap: Record<string, string> = {
  'Try Now': '/chart/line',
  'View Tickets': '/table/advance',
  'Explore Now': '/components/buttons',
};

export function FeatureSlider({ slides }: { slides: SlideItem[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;
  const activeSlide = slides[index];
  const bgClass = bgMap[activeSlide.bgColor] || 'bg-[#2274a5]';

  return (
    <div className="relative h-full min-h-[270px] rounded-md shadow-[0_1px_5px_rgba(100,100,111,0.17)] overflow-hidden">
      {/* Dot indicators top right matching Silk reference */}
      <div className="absolute top-4 end-6 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              i === index ? 'bg-white scale-110' : 'bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.35 }}
          className={`${bgClass} text-white p-7 sm:p-8 h-full flex flex-col justify-between`}
        >
          <div>
            <SafeImage
              src="/images/slick-icon.png"
              alt="Silk emblem"
              width={72}
              height={72}
              className="w-[72px] h-[72px] object-contain mb-6"
              fallbackText="S"
            />
            <h3 className="text-2xl font-semibold text-white mb-3 leading-snug">
              {activeSlide.title}
            </h3>
            <p className="text-white/90 text-[15px] leading-relaxed max-w-md mb-6">
              {activeSlide.description}
            </p>
          </div>
          <div>
            <Link
              to={routeMap[activeSlide.buttonText] || '/'}
              className="inline-flex items-center px-5 py-2 text-sm font-medium rounded-md bg-white text-[#222d33] hover:bg-[#ecf2f9] transition-colors"
            >
              {activeSlide.buttonText}
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
