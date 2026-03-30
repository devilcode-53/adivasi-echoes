import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import galleryData from "@/data/gallery_local.json";

interface GalleryPhoto {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  category: string;
  display_order: number;
}

const Gallery = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Read from local JSON file instead of Supabase
    setPhotos(galleryData as GalleryPhoto[]);
    setLoading(false);
  }, []);

  const categories = ["all", ...new Set(photos.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = activeCategory === "all" ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="section-padding max-w-7xl mx-auto">
      <SectionTitle title="Photo Gallery" subtitle="Explore 30 photos of tribal life, art, and culture" />

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${activeCategory === cat ? "tribal-gradient text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Photo grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="h-48 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="relative group cursor-pointer rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-card"
            >
              <div onClick={() => setSelected(photo)}>
                <img src={photo.image_url} alt={photo.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent flex items-end p-3">
                  <div>
                    <h3 className="font-display text-sm font-bold text-primary-foreground leading-tight">{photo.title}</h3>
                    <span className="text-xs text-primary-foreground/70 capitalize">{photo.category}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/70 backdrop-blur-sm" onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-card rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden">
              <div className="relative">
                <img src={selected.image_url} alt={selected.title} className="w-full h-80 object-cover" />
                <button onClick={() => setSelected(null)} className="absolute top-3 right-3 bg-foreground/50 text-primary-foreground p-2 rounded-full">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold tribal-text-gradient mb-2">{selected.title}</h3>
                <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium capitalize mb-3">{selected.category}</span>
                {selected.description && <p className="text-foreground/80">{selected.description}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
