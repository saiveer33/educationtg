  import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import Index from "./pages/Index.tsx";
import Predictor from "./pages/Predictor.tsx";
import Branches from "./pages/Branches.tsx";
import Colleges from "./pages/Colleges.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import SearchPage from "./pages/SearchPage.tsx";
import Bookmarks from "./pages/Bookmarks.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      {/* ── Global Video Background ── */}
      <div className="video-bg-wrapper">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="video-bg"
          src="/BG.mp4"
        />
        {/* Multi-layer overlay for readability */}
        <div className="video-bg-overlay" />
      </div>

      <BrowserRouter>
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/predictor" element={<Predictor />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
      <Chatbot />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
