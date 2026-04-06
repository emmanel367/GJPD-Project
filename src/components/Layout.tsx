/* 
  Layout Component
  Wraps all pages with Header, Footer, and WhatsApp button
*/

import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Site Header with Navigation */}
      <Header />
      
      {/* Main Content Area */}
      <main className="flex-1">
        {children}
      </main>
      
      {/* Site Footer */}
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
};

export default Layout;
