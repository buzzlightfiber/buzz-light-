import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Disclaimer strip above header */}
      <div className="w-full bg-yellow-100 text-yellow-900 text-center py-2 text-sm font-medium shadow-sm z-50">
        Disclaimer: Buzz Light Fiber is a registered business. For assistance, call our Toll-Free Number (TFN): <a href="tel:8333190063" className="underline font-semibold">(833) 319-0063</a>.
      </div>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
