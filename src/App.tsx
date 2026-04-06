/* 
  Main App Component
  Routes configuration for all pages
*/

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Page imports */
import Index from "./pages/Index";
import About from "./pages/About";
import WhatWeDo from "./pages/WhatWeDo";
import Projects from "./pages/Projects";
import Publications from "./pages/Publications";
import Media from "./pages/Media";
import Contact from "./pages/Contact";
import GetInvolved from "./pages/GetInvolved";
import Donate from "./pages/Donate";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/dev/">
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Index />} />
          
          {/* About Us Section */}
          <Route path="/about" element={<About />} />
          <Route path="/about/overview" element={<About />} />
          <Route path="/about/mission" element={<About />} />
          <Route path="/about/episcopal-committee" element={<About />} />
          <Route path="/about/team" element={<About />} />
          
          {/* What We Do */}
          <Route path="/what-we-do" element={<WhatWeDo />} />
          
          {/* Projects & Programmes */}
          <Route path="/projects" element={<Projects />} />
          
          {/* Publications */}
          <Route path="/publications" element={<Publications />} />
          <Route path="/publications/*" element={<Publications />} />
          
          {/* Media */}
          <Route path="/media" element={<Media />} />
          <Route path="/media/*" element={<Media />} />
          
          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          
          {/* Get Involved */}
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/get-involved/*" element={<GetInvolved />} />
          
          {/* Donate */}
          <Route path="/donate" element={<Donate />} />
          
          {/* 404 Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
