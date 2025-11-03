import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Product from "@/pages/Product";
import PalXOnline from "@/pages/PalXOnline";
import PalXStudio from "@/pages/PalXStudio";
import DreamRoom from "@/pages/DreamRoom";
import BotLab from "@/pages/BotLab";
import Architecture from "@/pages/Architecture";
import Pricing from "@/pages/Pricing";
import Booking from "@/pages/Booking";
import Cases from "@/pages/Cases";
import { Toaster } from 'sonner';
import AIBot from "./pages/AIBot";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const logout = () => {
    setIsAuthenticated(false);
  };
  
  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/online" element={<PalXOnline />} />
            <Route path="/studio" element={<PalXStudio />} />
            <Route path="/dreamroom" element={<DreamRoom />} />
            <Route path="/botlab" element={<BotLab />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/aibot" element={<AIBot />} />
            <Route path="*" element={
              <div className="container mx-auto py-12 text-center text-xl">
                Page not found</div>} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </AuthContext.Provider>
  );
}
