import { motion } from "framer-motion";
import { ArrowDown, BookOpen, Users, Palette, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-tribal.jpg";
import warliPattern from "@/assets/warli-pattern.jpg";
import tribalPortrait from "@/assets/tribal-portrait.jpg";
import tribalVillage from "@/assets/tribal-village.jpg";
import SectionTitle from "@/components/SectionTitle";
import { Link } from "react-router-dom";

const features = [
  { icon: MapPin, title: "30+ States", desc: "Explore tribes across every state", link: "/states" },
  { icon: Users, title: "Diverse Cultures", desc: "Languages, food, clothing & more", link: "/gallery" },
  { icon: Palette, title: "Art & Craft", desc: "Warli, Gond & tribal artforms", link: "/art" },
  { icon: BookOpen, title: "Learn & Quiz", desc: "Educational resources & quizzes", link: "/education" },
];

const Index = () => (
  <div>
    {/* Hero */}
    <section className="relative h-[90vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <img src={heroImage} alt="Tribal India" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-gradient-to-b from-tribal-earth/70 via-tribal-earth/50 to-tribal-earth/80" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-center px-4 max-w-4xl"
      >
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-tribal-cream mb-4 leading-tight">
          Tribal People <span className="text-tribal-ochre">of India</span>
        </h1>
        <p className="text-tribal-sand/90 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
          Discover the rich heritage, art, and traditions of India's indigenous communities
        </p>
        <Link
          to="/states"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full tribal-gradient text-tribal-cream font-semibold hover:opacity-90 transition-opacity shadow-lg"
        >
          Explore Tribes <ArrowDown size={18} />
        </Link>
      </motion.div>
    </section>

    {/* Warli divider */}
    <div className="h-16 overflow-hidden">
      <img src={warliPattern} alt="" className="w-full h-full object-cover opacity-30" loading="lazy" />
    </div>

    {/* Introduction */}
    <section className="section-padding max-w-6xl mx-auto">
      <SectionTitle title="About Tribal People" subtitle="The Original Inhabitants of India" />
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-4 text-foreground/80 leading-relaxed"
        >
          <p>India is home to a rich diversity of tribal communities that reflect the country's deep cultural roots and traditions. Tribal people, also known as Adivasis, are considered the original inhabitants of the land. They live in forests, hills, and remote areas and maintain a close connection with nature.</p>
          <p>Each tribe has its own language, customs, and traditions that have been preserved for generations. Their lifestyle is simple and sustainable, often depending on agriculture, hunting, and handicrafts. Tribal art, music, and dance play a significant role in their daily life and festivals.</p>
          <p>They celebrate nature and worship natural elements like trees, rivers, and mountains. Despite modernization, many tribal communities continue to follow their traditional ways of living. However, they also face challenges such as lack of education, healthcare, and employment opportunities.</p>
          <p>The government and various organizations are working to uplift their living conditions while preserving their culture. Tribal people contribute greatly to India's cultural diversity and heritage. Their knowledge of nature and environment is valuable for sustainable development.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          <img src={tribalPortrait} alt="Tribal woman" className="rounded-lg shadow-lg w-full h-48 object-cover" loading="lazy" width={800} height={800} />
          <img src={tribalVillage} alt="Tribal village" className="rounded-lg shadow-lg w-full h-48 object-cover mt-8" loading="lazy" width={1920} height={1080} />
        </motion.div>
      </div>
    </section>

    {/* Feature cards */}
    <section className="section-padding bg-card">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Explore Our Sections" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={f.link}
                className="block p-6 rounded-xl bg-background border border-border hover:border-tribal-terracotta hover:shadow-lg transition-all group"
              >
                <f.icon className="text-tribal-terracotta mb-3 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="font-display text-lg font-bold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Index;
