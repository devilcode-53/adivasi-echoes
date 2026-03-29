import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import gondArt from "@/assets/gond-art.jpg";
import warliPattern from "@/assets/warli-pattern.jpg";
import tribalCrafts from "@/assets/tribal-crafts.jpg";
import heroTribal from "@/assets/hero-tribal.jpg";

const artForms = [
  {
    name: "Warli Art",
    image: warliPattern,
    origin: "Maharashtra",
    description: "Warli painting is a form of tribal art practiced by the Warli tribe from the North Sahyadri Range in Maharashtra. Using simple geometric shapes — circles, triangles, and lines — Warli artists depict scenes of daily life, nature, and celebrations. The art is traditionally done using white rice paste on mud walls. Today, Warli art has gained global recognition and is used on canvas, fabrics, and pottery.",
    artist: "Jivya Soma Mashe (1943–2018) was the legendary Warli artist who brought this tribal art to international fame. He received the Padma Shri award for his contribution. His son Sadashiv continues the legacy, teaching young tribal artists to preserve this ancient tradition.",
  },
  {
    name: "Gond Art",
    image: gondArt,
    origin: "Madhya Pradesh",
    description: "Gond painting originates from the Gond tribe of Madhya Pradesh. It features vibrant colors and intricate dot-and-line patterns depicting flora, fauna, and mythological stories. Each painting tells a story connected to the tribe's relationship with nature. Gond art uses natural pigments made from charcoal, cow dung, plant sap, and colored soil.",
    artist: "Jangarh Singh Shyam (1962–2001) is considered the pioneer who brought Gond art to modern galleries. His innovative style inspired a new movement called 'Jangarh Kalam'. Artists like Bhajju Shyam and Durga Bai continue this tradition, creating stunning works exhibited worldwide.",
  },
  {
    name: "Pithora Art",
    image: heroTribal,
    origin: "Gujarat & Madhya Pradesh",
    description: "Pithora paintings are ritualistic wall paintings created by the Rathwa and Bhilala tribes. These paintings are made during important celebrations and are believed to bring prosperity. They depict horses, riders, sun, moon, and various deities. The paintings are done on the inner walls of houses using natural colors.",
    artist: "Pithora art is a communal creation led by the 'Lakharas' — special painter priests within the tribe. The lead artist performs rituals while painting, and the entire community participates. Notable practitioners include artists from Jhabua and Dahod districts who have exhibited at national galleries.",
  },
  {
    name: "Dokra Art",
    image: tribalCrafts,
    origin: "Chhattisgarh, West Bengal, Odisha",
    description: "Dokra is a non-ferrous metal casting technique using the lost-wax method, practiced by tribal artisans for over 4,000 years. The famous 'Dancing Girl' of Mohenjo-daro is considered an early example. Today, Dokra artisans create figurines, jewelry, lamps, and decorative items. Each piece is unique as the mold is broken after casting.",
    artist: "The Sitalpara and Thethar communities in Bastar are master Dokra craftsmen. Artists like Sukhdev and Madhya from Kondagaon have won national awards. They face challenges of modernization but government schemes now support their livelihood and artisan training programs.",
  },
];

const ArtCraft = () => (
  <div className="section-padding max-w-7xl mx-auto">
    <SectionTitle title="Art & Craft Showcase" subtitle="Ancient art forms preserved through generations" />

    <div className="space-y-16">
      {artForms.map((art, i) => (
        <motion.div
          key={art.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
        >
          <div className={i % 2 === 1 ? "md:order-2" : ""}>
            <img
              src={art.image}
              alt={art.name}
              className="rounded-xl shadow-lg w-full h-72 object-cover"
              loading="lazy"
            />
          </div>
          <div className={i % 2 === 1 ? "md:order-1" : ""}>
            <span className="text-sm font-medium text-tribal-terracotta">{art.origin}</span>
            <h3 className="font-display text-2xl font-bold mt-1 mb-3">{art.name}</h3>
            <p className="text-foreground/80 leading-relaxed mb-4">{art.description}</p>
            <div className="p-4 bg-tribal-sand/50 rounded-lg border-l-4 border-tribal-terracotta">
              <h4 className="font-display font-bold text-sm mb-1 text-tribal-terracotta">Artist Stories</h4>
              <p className="text-sm text-foreground/70">{art.artist}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default ArtCraft;
