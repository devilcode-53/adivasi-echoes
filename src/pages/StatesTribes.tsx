import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, Languages, UtensilsCrossed, Shirt, Gem, PartyPopper, History, Search } from "lucide-react";
import { statesData, StateInfo, TribeInfo } from "@/data/statesData";
import SectionTitle from "@/components/SectionTitle";
import IndiaStateMap from "@/components/IndiaStateMap";

const tabs = [
  { key: "history", label: "History", icon: History },
  { key: "language", label: "Language", icon: Languages },
  { key: "food", label: "Food", icon: UtensilsCrossed },
  { key: "clothing", label: "Clothing", icon: Shirt },
  { key: "ornaments", label: "Ornaments", icon: Gem },
  { key: "festivals", label: "Festivals", icon: PartyPopper },
] as const;

type TabKey = typeof tabs[number]["key"];

const imageTabs: TabKey[] = ["food", "clothing", "ornaments", "festivals"];

const imageKeyMap: Record<string, keyof TribeInfo> = {
  food: "foodImages",
  clothing: "clothingImages",
  ornaments: "ornamentsImages",
  festivals: "festivalsImages",
};

const StateCard = ({ state, onClick }: { state: StateInfo; onClick: () => void }) => (
  <motion.button
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.03 }}
    onClick={onClick}
    className="p-5 rounded-xl bg-card border border-border hover:border-tribal-terracotta transition-all text-left group shadow-sm hover:shadow-md"
  >
    <MapPin className="text-tribal-terracotta mb-2 group-hover:scale-110 transition-transform" size={24} />
    <h3 className="font-display text-lg font-bold">{state.name}</h3>
    <p className="text-sm text-muted-foreground mt-1">
      {state.tribes.length} tribe{state.tribes.length > 1 ? "s" : ""} listed
    </p>
  </motion.button>
);

const TribeDetail = ({ tribe }: { tribe: TribeInfo }) => {
  const [activeTab, setActiveTab] = useState<TabKey>("history");

  const hasImages = imageTabs.includes(activeTab);
  const images = hasImages ? (tribe[imageKeyMap[activeTab]] as string[]) : [];

  return (
    <div className="mt-4 p-4 bg-background rounded-lg border border-border">
      <h4 className="font-display text-xl font-bold text-tribal-terracotta mb-3">{tribe.name}</h4>
      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "tribal-gradient text-tribal-cream"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon size={14} /> {tab.label}
          </button>
        ))}
      </div>
      <p className="text-foreground/80 leading-relaxed mb-4">{tribe[activeTab as keyof TribeInfo] as string}</p>
      {hasImages && images.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((imgUrl, i) => (
            <img
              key={i}
              src={imgUrl}
              alt={`${tribe.name} ${activeTab} ${i + 1}`}
              className="w-full h-32 object-cover rounded-lg border border-border"
              loading="lazy"
            />
          ))}
        </div>
      )}
    </div>
  );
};

const StateModal = ({ state, onClose }: { state: StateInfo; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      onClick={(e) => e.stopPropagation()}
      className="bg-card rounded-2xl p-6 max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-2xl font-bold tribal-text-gradient">{state.name}</h3>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* State Map */}
      <div className="mb-4 flex justify-center">
        <IndiaStateMap highlightState={state.name} className="h-48 w-auto" />
      </div>

      <p className="text-muted-foreground mb-4">
        Tribes found in {state.name}: {state.tribes.map((t) => t.name).join(", ")}
      </p>
      {state.tribes.map((tribe) => (
        <TribeDetail key={tribe.name} tribe={tribe} />
      ))}
    </motion.div>
  </motion.div>
);

const StatesTribes = () => {
  const [selectedState, setSelectedState] = useState<StateInfo | null>(null);
  const [search, setSearch] = useState("");

  const filtered = statesData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.tribes.some((t) => t.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="section-padding max-w-7xl mx-auto">
      <SectionTitle title="States & Tribes" subtitle="Click any state to explore its tribal communities" />

      <div className="max-w-md mx-auto mb-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder="Search states or tribes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-tribal-terracotta transition-colors"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map((state) => (
          <StateCard key={state.name} state={state} onClick={() => setSelectedState(state)} />
        ))}
      </div>
      <AnimatePresence>
        {selectedState && <StateModal state={selectedState} onClose={() => setSelectedState(null)} />}
      </AnimatePresence>
    </div>
  );
};

export default StatesTribes;
