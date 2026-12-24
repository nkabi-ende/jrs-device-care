import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useMatch } from "react-router-dom";
import Index from "./pages/Index";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import { useCartSync } from "./hooks/useCartSync";

const queryClient = new QueryClient();

const AppRoutes = () => {
  useCartSync();
  return (
    <Routes>
      <Route path="/academy/beginner" element={<Index page="academy/beginner" />} />
      <Route path="/academy/onboarding" element={<Index page="academy/onboarding" />} />
      <Route path="/corporate/fleet-repairs" element={<Index page="corporate/fleet-repairs" />} />
      <Route path="/phone-screen-repairs-durban" element={<Index page="phone-screen-repairs-durban" />} />
      <Route path="/blog/practical-skills-youth-employment-south-africa" element={<Index page="blog/practical-skills-youth-employment-south-africa" />} />
      <Route path="/authors/brandon-tj-nkabinde" element={<Index page="authors/brandon-tj-nkabinde" />} />
      <Route path="/blog" element={<Index page="blog" />} />
      <Route path="/blog/iphone-duo-review" element={<Index page="blog/iphone-duo-review" />} />
      <Route path="/laptop-repairs-durban" element={<Index page="laptop-repairs-durban" />} />
      <Route path="/electronics-repairs-durban" element={<Index page="electronics-repairs-durban" />} />
      <Route path="/" element={<Index />} />
      <Route path="/repairs" element={<Index page="repairs" />} />
      <Route path="/pricing" element={<Index page="pricing" />} />
      <Route path="/iphone-repair-prices" element={<Index page="iphone-repair-prices" />} />
      <Route path="/academy" element={<Index page="academy" />} />
      <Route path="/corporate" element={<Index page="corporate" />} />
      <Route path="/cctv" element={<Index page="cctv" />} />
      <Route path="/contact" element={<Index page="contact" />} />
      <Route path="/franchise" element={<Index page="franchise" />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop/:handle" element={<ProductDetail />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const SiteSupport = () => useMatch("/franchise") ? null : <FloatingWhatsApp />;

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-center" />
      <BrowserRouter>
        <AppRoutes />
        <SiteSupport />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

