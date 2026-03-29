import { motion } from "framer-motion";
import { Camera, MapPin, Info, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import tribalVillage from "@/assets/tribal-village.jpg";
import tribalFestival from "@/assets/tribal-festival.jpg";
import tribalCrafts from "@/assets/tribal-crafts.jpg";
import tribalPortrait from "@/assets/tribal-portrait.jpg";
import heroTribal from "@/assets/hero-tribal.jpg";

const tourStops = [
  { title: "Village Entrance", image: tribalVillage, desc: "Welcome to a traditional tribal village nestled in the hills. Notice the mud-walled homes with thatched roofs, built using sustainable materials from the surrounding forest." },
  { title: "Community Gathering", image: heroTribal, desc: "The central area where the village gathers for dances, festivals, and important decisions. The bonfire pit is the heart of social life." },
  { title: "Artisan Workshop", image: tribalCrafts, desc: "Watch tribal artisans create beautiful handicrafts — weaving baskets from bamboo, shaping pottery, and creating bead jewelry passed down through generations." },
  { title: "Festival Ground", image: tribalFestival, desc: "Experience the vibrant energy of tribal festivals with drumming, dancing, and elaborate costumes. Music echoes through the hills during celebration nights." },
  { title: "Elder's Corner", image: tribalPortrait, desc: "Meet the village elders — keepers of ancient wisdom, oral history, and medicinal knowledge. They guide the community with stories of ancestors." },
];

const visitTips = [
  "Always seek permission before entering a tribal village — respect their boundaries.",
  "Do not photograph people without their explicit consent.",
  "Dress modestly and appropriately for the local culture.",
  "Learn a few words in their local language — it shows respect.",
  "Do not litter or bring plastic into forest areas.",
  "Buy handicrafts directly from artisans to support their livelihood.",
  "Avoid touching or taking any sacred objects or natural items.",
  "Listen more than you speak — oral traditions are precious.",
  "Participate in activities only when invited to do so.",
  "Leave the village as you found it — sustainable tourism matters.",
];

const VirtualTour = () => (
  <div className="section-padding max-w-7xl mx-auto">
    <SectionTitle title="Virtual Tribal Village Tour" subtitle="Immerse yourself in the daily life of a tribal community" />

    {/* Tour stops */}
    <div className="space-y-12 mb-16">
      {tourStops.map((stop, i) => (
        <motion.div
          key={stop.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "" : ""}`}
        >
          <div className={i % 2 === 1 ? "md:order-2" : ""}>
            <div className="relative rounded-xl overflow-hidden shadow-lg group">
              <img src={stop.image} alt={stop.title} className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-tribal-earth/80 text-tribal-cream text-xs px-3 py-1.5 rounded-full">
                <Camera size={12} /> Stop {i + 1}
              </div>
            </div>
          </div>
          <div className={i % 2 === 1 ? "md:order-1" : ""}>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-tribal-terracotta" size={18} />
              <span className="text-sm text-tribal-terracotta font-medium">Tour Stop {i + 1}</span>
            </div>
            <h3 className="font-display text-2xl font-bold mb-3">{stop.title}</h3>
            <p className="text-foreground/80 leading-relaxed">{stop.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Embedded video */}
    <div className="mb-16">
      <h3 className="font-display text-2xl font-bold text-center mb-6">🎬 Watch: Life in a Tribal Village</h3>
      <div className="max-w-3xl mx-auto aspect-video rounded-xl overflow-hidden shadow-lg">
        <iframe
          src="https://www.youtube.com/embed/L3P-r8w_jQA"
          title="Tribal Village Life"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>

    {/* Visit tips */}
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <Info className="text-tribal-terracotta" size={24} />
        <h3 className="font-display text-2xl font-bold">What to Do When Visiting a Tribal Village</h3>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {visitTips.map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-2 p-3 rounded-lg bg-card border border-border"
          >
            <CheckCircle className="text-tribal-forest mt-0.5 shrink-0" size={16} />
            <p className="text-sm text-foreground/80">{tip}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default VirtualTour;
