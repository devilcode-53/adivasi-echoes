import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import StatesTribes from "./pages/StatesTribes";
import Gallery from "./pages/Gallery";
import ArtCraft from "./pages/ArtCraft";
import FunFacts from "./pages/FunFacts";
import Education from "./pages/Education";
import CurrentIssues from "./pages/CurrentIssues";
import Community from "./pages/Community";
import VirtualTour from "./pages/VirtualTour";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/states" element={<StatesTribes />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/art" element={<ArtCraft />} />
            <Route path="/fun-facts" element={<FunFacts />} />
            <Route path="/education" element={<Education />} />
            <Route path="/issues" element={<CurrentIssues />} />
            <Route path="/community" element={<Community />} />
            <Route path="/virtual-tour" element={<VirtualTour />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
