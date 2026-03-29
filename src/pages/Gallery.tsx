import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, LogIn, LogOut, Pencil, Trash2, Plus, Save } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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

  // Admin state
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Edit state
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  useEffect(() => {
    fetchPhotos();
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin");
      setIsAdmin(!!(data && data.length > 0));
    }
  };

  const fetchPhotos = async () => {
    const { data, error } = await supabase
      .from("gallery_photos")
      .select("*")
      .order("display_order", { ascending: true });
    if (!error && data) setPhotos(data);
    setLoading(false);
  };

  const handleLogin = async () => {
    setLoginLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error("Login failed: " + error.message);
    } else if (data.session) {
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.session.user.id).eq("role", "admin");
      if (roles && roles.length > 0) {
        setIsAdmin(true);
        setShowLogin(false);
        toast.success("Logged in as admin");
      } else {
        toast.error("You don't have admin access");
        await supabase.auth.signOut();
      }
    }
    setLoginLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
    toast.success("Logged out");
  };

  const startEdit = (photo: GalleryPhoto) => {
    setEditingPhoto(photo);
    setEditUrl(photo.image_url);
    setEditTitle(photo.title);
    setEditDesc(photo.description || "");
  };

  const saveEdit = async () => {
    if (!editingPhoto) return;
    const { error } = await supabase
      .from("gallery_photos")
      .update({ image_url: editUrl, title: editTitle, description: editDesc })
      .eq("id", editingPhoto.id);
    if (error) {
      toast.error("Failed to update photo");
    } else {
      toast.success("Photo updated!");
      setEditingPhoto(null);
      fetchPhotos();
    }
  };

  const deletePhoto = async (id: string) => {
    const { error } = await supabase.from("gallery_photos").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete");
    } else {
      toast.success("Photo deleted");
      fetchPhotos();
    }
  };

  const categories = ["all", ...new Set(photos.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = activeCategory === "all" ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="section-padding max-w-7xl mx-auto">
      <SectionTitle title="Photo Gallery" subtitle="Explore 30 photos of tribal life, art, and culture" />

      {/* Admin controls */}
      <div className="flex justify-end mb-4 gap-2">
        {isAdmin ? (
          <button onClick={handleLogout} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-destructive text-destructive-foreground text-sm font-medium">
            <LogOut size={14} /> Logout
          </button>
        ) : (
          <button onClick={() => setShowLogin(!showLogin)} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-medium hover:text-foreground transition-colors">
            <LogIn size={14} /> Admin
          </button>
        )}
      </div>

      {/* Login form */}
      {showLogin && !isAdmin && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm mx-auto mb-8 p-6 rounded-xl bg-card border border-border">
          <h3 className="font-display text-lg font-bold mb-4">Admin Login</h3>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 mb-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground" />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 mb-4 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground" />
          <button onClick={handleLogin} disabled={loginLoading} className="w-full py-2 rounded-lg tribal-gradient text-primary-foreground font-medium disabled:opacity-50">
            {loginLoading ? "Logging in..." : "Login"}
          </button>
        </motion.div>
      )}

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
              activeCategory === cat ? "tribal-gradient text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Edit modal */}
      <AnimatePresence>
        {editingPhoto && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm" onClick={() => setEditingPhoto(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="bg-card rounded-2xl p-6 max-w-md w-full shadow-2xl">
              <h3 className="font-display text-xl font-bold mb-4">Edit Photo</h3>
              <label className="text-sm font-medium text-muted-foreground">Title</label>
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="w-full px-3 py-2 mb-3 rounded-lg border border-border bg-background text-foreground" />
              <label className="text-sm font-medium text-muted-foreground">Description</label>
              <textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="w-full px-3 py-2 mb-3 rounded-lg border border-border bg-background text-foreground" rows={2} />
              <label className="text-sm font-medium text-muted-foreground">Image URL</label>
              <input value={editUrl} onChange={(e) => setEditUrl(e.target.value)} className="w-full px-3 py-2 mb-3 rounded-lg border border-border bg-background text-foreground" />
              {editUrl && <img src={editUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg mb-4" />}
              <div className="flex gap-2">
                <button onClick={saveEdit} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg tribal-gradient text-primary-foreground font-medium"><Save size={14} /> Save</button>
                <button onClick={() => setEditingPhoto(null)} className="flex-1 py-2 rounded-lg bg-muted text-muted-foreground font-medium">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
              {isAdmin && (
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); startEdit(photo); }} className="p-1.5 rounded-full bg-card/90 text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Pencil size={12} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); deletePhoto(photo.id); }} className="p-1.5 rounded-full bg-card/90 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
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
