import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, User, BookHeart } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

interface Comment {
  id: number;
  name: string;
  message: string;
  date: string;
}

const sampleStories = [
  { name: "Ramesh K.", story: "I visited the Bhil tribal village in Rajasthan last year. The warmth and hospitality of the community was heartwarming. Their Bhagoria festival was the most colorful celebration I've ever witnessed." },
  { name: "Priya S.", story: "As a researcher, I spent 6 months with the Gond tribe. Their knowledge of medicinal plants is extraordinary — they can identify over 300 plant species and their healing properties." },
  { name: "Anil M.", story: "My grandmother was from the Santhal tribe. She taught me traditional Santhali songs and the importance of the Sarhul festival. I'm proud of my tribal heritage." },
];

const Community = () => {
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, name: "Visitor", message: "Beautiful website! Learned so much about tribal cultures.", date: "2024-01-15" },
  ]);
  const [commentForm, setCommentForm] = useState({ name: "", message: "" });
  const [knowledgeForm, setKnowledgeForm] = useState({ name: "", topic: "", content: "" });
  const [submitted, setSubmitted] = useState(false);

  const addComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.message.trim()) return;
    setComments((prev) => [
      { id: Date.now(), name: commentForm.name, message: commentForm.message, date: new Date().toISOString().split("T")[0] },
      ...prev,
    ]);
    setCommentForm({ name: "", message: "" });
  };

  const submitKnowledge = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setKnowledgeForm({ name: "", topic: "", content: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="section-padding max-w-6xl mx-auto">
      <SectionTitle title="Community" subtitle="Share your experiences and knowledge" />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Comments */}
        <div>
          <h3 className="font-display text-xl font-bold flex items-center gap-2 mb-4">
            <MessageCircle className="text-tribal-terracotta" size={22} /> Comments
          </h3>
          <form onSubmit={addComment} className="bg-card p-4 rounded-xl border border-border mb-6 space-y-3">
            <input
              type="text"
              placeholder="Your Name"
              value={commentForm.name}
              onChange={(e) => setCommentForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full p-2.5 rounded-lg bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              maxLength={100}
            />
            <textarea
              placeholder="Write a comment..."
              value={commentForm.message}
              onChange={(e) => setCommentForm((f) => ({ ...f, message: e.target.value }))}
              className="w-full p-2.5 rounded-lg bg-background border border-input text-sm h-20 resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              maxLength={500}
            />
            <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg tribal-gradient text-tribal-cream text-sm font-medium">
              <Send size={14} /> Post Comment
            </button>
          </form>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {comments.map((c) => (
              <div key={c.id} className="p-3 bg-card rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <User size={14} className="text-tribal-terracotta" />
                  <span className="text-sm font-medium">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{c.date}</span>
                </div>
                <p className="text-sm text-foreground/80">{c.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Submission */}
        <div>
          <h3 className="font-display text-xl font-bold flex items-center gap-2 mb-4">
            <BookHeart className="text-tribal-terracotta" size={22} /> Share Knowledge
          </h3>
          {submitted && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-tribal-forest/20 text-tribal-forest rounded-lg text-sm font-medium">
              ✓ Thank you for sharing your knowledge!
            </motion.div>
          )}
          <form onSubmit={submitKnowledge} className="bg-card p-4 rounded-xl border border-border space-y-3 mb-8">
            <input
              type="text" placeholder="Your Name" value={knowledgeForm.name}
              onChange={(e) => setKnowledgeForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full p-2.5 rounded-lg bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              maxLength={100} required
            />
            <input
              type="text" placeholder="Topic (e.g., Tribal Art, Festival)" value={knowledgeForm.topic}
              onChange={(e) => setKnowledgeForm((f) => ({ ...f, topic: e.target.value }))}
              className="w-full p-2.5 rounded-lg bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              maxLength={200} required
            />
            <textarea
              placeholder="Share your knowledge or experience..."
              value={knowledgeForm.content}
              onChange={(e) => setKnowledgeForm((f) => ({ ...f, content: e.target.value }))}
              className="w-full p-2.5 rounded-lg bg-background border border-input text-sm h-28 resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              maxLength={1000} required
            />
            <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg tribal-gradient text-tribal-cream text-sm font-medium">
              <Send size={14} /> Submit
            </button>
          </form>

          {/* Community Stories */}
          <h3 className="font-display text-xl font-bold flex items-center gap-2 mb-4">
            <BookHeart className="text-tribal-ochre" size={22} /> Community Stories
          </h3>
          <div className="space-y-4">
            {sampleStories.map((s, i) => (
              <div key={i} className="p-4 bg-card rounded-lg border border-border">
                <p className="text-sm font-bold text-tribal-terracotta mb-1">{s.name}</p>
                <p className="text-sm text-foreground/80">{s.story}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
