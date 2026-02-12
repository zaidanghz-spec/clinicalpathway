import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { EnhancedLoginPage } from "./components/Auth/EnhancedLoginPage";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { PathwaySection } from "./components/PathwaySection";
import { PathwaySelector } from "./components/PathwaySelector";
import { CTASection } from "./components/CTASection";
import { useEffect } from "react";

function MainApp() {
  const { isAuthenticated } = useAuth();

  // Set document title and meta tags for SEO
  useEffect(() => {
    document.title = "Clinical Pathway Indonesia - Evidence-Based Medical Guidelines";
    
    // FORCE LIGHT MODE - Remove dark class if exists
    document.documentElement.classList.remove('dark');
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Aplikasi Clinical Pathway profesional untuk 30 penyakit umum di Indonesia dengan protokol emergency, clinical decision support, dan evidence-based guidelines sesuai PPK Indonesia.');
    }
    
    // Meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'clinical pathway, indonesia, medical guidelines, emergency protocol, PPK, evidence-based medicine, WHO guidelines, dengue, typhoid, pneumonia, tuberculosis, malaria');
    }
  }, []);

  // Show enhanced login page if not authenticated
  if (!isAuthenticated) {
    return <EnhancedLoginPage />;
  }

  // Show main application if authenticated
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      <Header />
      <Hero />
      <Features />
      <PathwaySection />
      <PathwaySelector />
      <CTASection />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
