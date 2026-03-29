import { useState } from "react";
import { motion } from "framer-motion";
import { TreePine, GraduationCap, Landmark, Briefcase, Heart, Send, Mail, Phone } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const issues = [
  {
    icon: TreePine,
    title: "Forest Rights",
    points: [
      "The Forest Rights Act 2006 recognizes tribal rights over forest land and resources.",
      "Many tribal communities still face eviction from their ancestral lands due to development projects.",
      "Mining and deforestation threaten the ecological knowledge systems of forest-dwelling tribes.",
      "Community Forest Rights (CFR) give villages the right to manage and protect their forests.",
      "Conflicts between conservation policies and tribal livelihoods remain a significant challenge.",
    ],
  },
  {
    icon: GraduationCap,
    title: "Educational Challenges",
    points: [
      "Tribal literacy rate (59%) is significantly lower than the national average (74%).",
      "Remote locations make it difficult to establish and maintain schools in tribal areas.",
      "Language barriers — tribal children are often taught in languages they don't speak at home.",
      "Eklavya Model Residential Schools (EMRS) aim to provide quality education in tribal areas.",
      "Dropout rates remain high due to economic pressures and cultural factors.",
    ],
  },
  {
    icon: Landmark,
    title: "Government Schemes",
    points: [
      "Van Dhan Yojana — helps tribal people add value to forest produce for better income.",
      "Tribal Sub-Plan (TSP) — allocates proportional funds for tribal development.",
      "TRIFED (Tribal Cooperative Marketing) helps artisans sell products at fair prices.",
      "Pradhan Mantri Adi Adarsh Gram Yojana — aims to develop 36,000 tribal villages.",
      "Scholarship schemes for tribal students pursuing higher education and professional courses.",
    ],
  },
  {
    icon: Briefcase,
    title: "Job Opportunities",
    points: [
      "Government reservations — 7.5% seats reserved for STs in government jobs and education.",
      "Forest department jobs — tribal youth employed as forest guards and eco-tourism guides.",
      "Handicraft cooperatives providing sustainable livelihoods for tribal artisans.",
      "Skill development programs through ITIs and vocational training centers in tribal areas.",
      "Tribal entrepreneurship through Self-Help Groups (SHGs) and microfinance initiatives.",
    ],
  },
];

const CurrentIssues = () => {
  const [helpForm, setHelpForm] = useState({ name: "", email: "", phone: "", helpType: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setHelpForm({ name: "", email: "", phone: "", helpType: "", message: "" });
    }, 3000);
  };

  return (
    <div className="section-padding max-w-6xl mx-auto">
      <SectionTitle title="Current Issues & Development" subtitle="Challenges faced by tribal communities and efforts for progress" />

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {issues.map((issue, i) => (
          <motion.div
            key={issue.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border border-border p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg tribal-gradient">
                <issue.icon className="text-tribal-cream" size={24} />
              </div>
              <h3 className="font-display text-xl font-bold">{issue.title}</h3>
            </div>
            <ul className="space-y-3">
              {issue.points.map((point, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-tribal-terracotta mt-2 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Help / Contact Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-card rounded-2xl border border-border p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg tribal-gradient">
            <Heart className="text-tribal-cream" size={24} />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold">Want to Help Tribal Communities?</h3>
            <p className="text-muted-foreground text-sm">Fill out this form and let us know how you'd like to contribute</p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">🙏</div>
            <h4 className="font-display text-xl font-bold text-tribal-forest mb-2">Thank You!</h4>
            <p className="text-muted-foreground">Your message has been received. We will contact you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">Your Name *</label>
              <input
                type="text" required
                value={helpForm.name}
                onChange={(e) => setHelpForm({ ...helpForm, name: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email *</label>
              <input
                type="email" required
                value={helpForm.email}
                onChange={(e) => setHelpForm({ ...helpForm, email: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="tel"
                value={helpForm.phone}
                onChange={(e) => setHelpForm({ ...helpForm, phone: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta"
                placeholder="Your phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">How would you like to help? *</label>
              <select
                required
                value={helpForm.helpType}
                onChange={(e) => setHelpForm({ ...helpForm, helpType: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta"
              >
                <option value="">Select an option</option>
                <option value="donate">Donate to tribal welfare</option>
                <option value="volunteer">Volunteer for education programs</option>
                <option value="craft">Buy tribal handicrafts</option>
                <option value="awareness">Spread awareness</option>
                <option value="medical">Medical / Healthcare help</option>
                <option value="legal">Legal aid & rights support</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Tell us more about how you want to help *</label>
              <textarea
                required rows={4}
                value={helpForm.message}
                onChange={(e) => setHelpForm({ ...helpForm, message: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta resize-none"
                placeholder="Describe how you'd like to contribute to tribal welfare..."
              />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="inline-flex items-center gap-2 px-8 py-3 rounded-full tribal-gradient text-tribal-cream font-semibold hover:opacity-90 transition-opacity">
                <Send size={16} /> Submit
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground">
          <a href="mailto:kajalpradhan900@gmail.com" className="flex items-center gap-2 hover:text-tribal-terracotta transition-colors">
            <Mail size={16} /> kajalpradhan900@gmail.com
          </a>
          <a href="tel:6372267165" className="flex items-center gap-2 hover:text-tribal-terracotta transition-colors">
            <Phone size={16} /> 6372267165
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default CurrentIssues;
