import { motion } from "framer-motion";
import { Sparkles, TreePine, Ghost, BookOpen, Star, Mountain, Droplets, Sun } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const funFacts = [
  { icon: Sparkles, title: "Living Root Bridges", fact: "The Khasi tribe of Meghalaya grows living bridges from rubber tree roots — some are over 500 years old and can hold 50 people at once!" },
  { icon: TreePine, title: "Sacred Groves", fact: "Many tribes protect 'sacred groves' — untouched forests dedicated to spirits. These are some of India's most biodiverse areas." },
  { icon: Ghost, title: "Spirit Worship", fact: "The Bonda tribe believes spirits inhabit every natural element. They perform elaborate rituals to appease mountain and river spirits." },
  { icon: Star, title: "Matrilineal Society", fact: "The Khasi and Garo tribes follow matrilineal descent — children take the mother's surname and property passes through women." },
  { icon: Mountain, title: "Headhunting Legacy", fact: "Naga tribes were once fierce headhunters. Today they channel that warrior spirit into colorful festivals and sporting events." },
  { icon: Droplets, title: "Rain Prediction", fact: "The Irula tribe can predict rain by observing ant behavior, cloud patterns, and listening to specific bird calls — centuries before weather apps!" },
  { icon: Sun, title: "Body Art as Identity", fact: "Baiga women get intricate full-body tattoos called 'godna' — each pattern tells their life story, clan, and marital status." },
  { icon: Sparkles, title: "Malaria Immunity", fact: "The Tharu tribe of UP has developed genetic resistance to malaria over generations, fascinating modern scientists." },
];

const folkStories = [
  {
    title: "The Tiger and the Gond Princess",
    story: "According to Gond mythology, their ancestors were born from a magic cave where a tiger guarded the entrance. The bravest among them befriended the tiger and emerged as the first Gond chief. This story teaches the Gonds to respect all creatures of the forest.",
  },
  {
    title: "The Creation of Rivers (Santhal)",
    story: "Santhals believe that the first man and woman, Pilchu Haram and Pilchu Budhi, cried so much after being separated by a great mountain that their tears created all the rivers of India. This is why rivers are sacred to them.",
  },
  {
    title: "Why the Moon Has Spots (Munda)",
    story: "The Munda tribe tells of a time when the Sun and Moon were siblings. The Moon was jealous and tried to shine brighter, but Sing Bonga (the supreme god) punished it with dark spots. This is why the Moon can never outshine the Sun.",
  },
  {
    title: "The Sacred Sal Tree (Oraon)",
    story: "Oraon mythology says the creator god planted the first Sal tree and from its branches, birds carried seeds across the earth. The Sarhul festival celebrates this creation story with the worship of Sal trees.",
  },
];

const FunFacts = () => (
  <div className="section-padding max-w-7xl mx-auto">
    <SectionTitle title="Fun Facts & Mythology" subtitle="Fascinating traditions and ancient stories" />

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
      {funFacts.map((fact, i) => (
        <motion.div
          key={fact.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="p-5 rounded-xl bg-card border border-border hover:border-tribal-ochre transition-colors group"
        >
          <fact.icon className="text-tribal-ochre mb-3 group-hover:rotate-12 transition-transform" size={28} />
          <h3 className="font-display font-bold mb-2">{fact.title}</h3>
          <p className="text-sm text-muted-foreground">{fact.fact}</p>
        </motion.div>
      ))}
    </div>

    <SectionTitle title="Folk Stories & Beliefs" subtitle="Tales passed down through generations" />
    <div className="grid md:grid-cols-2 gap-6">
      {folkStories.map((story, i) => (
        <motion.div
          key={story.title}
          initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-6 rounded-xl bg-card border border-border"
        >
          <div className="flex items-start gap-3">
            <BookOpen className="text-tribal-terracotta mt-1 shrink-0" size={22} />
            <div>
              <h3 className="font-display text-lg font-bold mb-2">{story.title}</h3>
              <p className="text-foreground/80 leading-relaxed text-sm">{story.story}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default FunFacts;
