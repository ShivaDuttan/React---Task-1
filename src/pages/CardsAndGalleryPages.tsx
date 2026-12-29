import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SafeImage } from '../components/SafeImage';

interface BasicCard {
  title: string;
  description?: string;
  text?: string;
  imageUrl?: string;
  image?: string;
  buttonText?: string;
}

interface ProfileCard {
  name: string;
  title: string;
  imageUrl: string;
  socials: string[];
}

interface GalleryItem {
  title: string;
  description: string;
  imageUrl: string;
}

export function BasicCardsPage() {
  const [cardsOne, setCardsOne] = useState<BasicCard[]>([]);
  const [cardsTwo, setCardsTwo] = useState<BasicCard[]>([]);

  useEffect(() => {
    fetch('/data/cards/basic-cards-one.json').then((r) => r.json()).then(setCardsOne).catch(() => {});
    fetch('/data/cards/basic-cards-two.json').then((r) => r.json()).then(setCardsTwo).catch(() => {});
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Basic Cards</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cardsOne.map((c, i) => (
          <div key={i} className="silk-card overflow-hidden flex flex-col">
            <SafeImage
              src={c.imageUrl || c.image || `/images/card-${(i % 4) + 1}.jpg`}
              alt={c.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-5 flex-1 flex flex-col">
              <h5 className="text-lg font-semibold text-[#222d33] dark:text-white mb-2">{c.title}</h5>
              <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] mb-4 flex-1">
                {c.description || c.text}
              </p>
              <button type="button" className="self-start px-4 py-2 text-sm font-medium rounded-md btn-silk-primary cursor-pointer">
                {c.buttonText || 'Read More'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cardsTwo.map((c, i) => (
          <div key={i} className="silk-card overflow-hidden flex flex-col">
            {c.image && (
              <SafeImage
                src={c.image}
                alt={c.title}
                className="w-full h-44 object-cover"
              />
            )}
            <div className="p-6 flex-1">
              <h5 className="text-lg font-semibold text-[#222d33] dark:text-white mb-2">{c.title}</h5>
              <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] mb-4">
                {c.description || c.text}
              </p>
              <span className="text-sm font-medium text-[#2274a5]">Learn more →</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function AdvanceCardsPage() {
  const [profiles, setProfiles] = useState<ProfileCard[]>([]);

  useEffect(() => {
    fetch('/data/cards/advance-cards.json').then((r) => r.json()).then(setProfiles).catch(() => {});
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Advance Cards</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {profiles.map((p, i) => (
          <div key={i} className="silk-card p-6 text-center">
            <SafeImage
              src={p.imageUrl}
              alt={p.name}
              width={92}
              height={92}
              className="w-[92px] h-[92px] rounded-full border-4 border-[#2274a5] object-cover mx-auto mb-4"
              fallbackText={p.name[0]}
            />
            <h5 className="text-base font-semibold text-[#222d33] dark:text-white mb-1">{p.name}</h5>
            <p className="text-sm text-[#6d6b77] dark:text-[#a0a5ba] mb-4">{p.title}</p>
            <div className="flex items-center justify-center gap-3">
              {p.socials.map((icon) => (
                <a
                  key={icon}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-full bg-[#ecf2f9] dark:bg-[#21273e] text-[#2274a5] hover:bg-[#2274a5] hover:text-white flex items-center justify-center transition-colors"
                >
                  <i className={icon} />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function GalleryGridPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch('/data/gallery/gallery-grid.json').then((r) => r.json()).then(setItems).catch(() => {});
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h3 className="text-[1.5rem] font-semibold text-[#222d33] dark:text-white">Gallery Grid</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSelected(item)}
            className="group relative h-[320px] rounded-md overflow-hidden text-start cursor-pointer shadow-[0_1px_5px_rgba(100,100,111,0.17)]"
          >
            <SafeImage
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent group-hover:from-[#2274a5]/90 group-hover:via-[#2274a5]/50 transition-colors" />
            <div className="absolute bottom-6 inset-x-6 text-white z-10">
              <h4 className="text-xl font-semibold text-white mb-1">{item.title}</h4>
              <p className="text-sm text-white/85 m-0">{item.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[1060] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-3xl w-full bg-white dark:bg-[#2b3047] rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={selected.imageUrl}
              alt={selected.title}
              className="w-full max-h-[65vh] object-cover"
            />
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-semibold text-[#222d33] dark:text-white">{selected.title}</h4>
                <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8] m-0">{selected.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
