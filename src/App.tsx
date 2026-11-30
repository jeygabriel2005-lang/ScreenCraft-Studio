import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { InfrastructureScreen } from './components/InfrastructureScreen';
import { InquiryModal } from './components/InquiryModal';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { RealEstateScreen } from './components/RealEstateScreen';
import { TourismScreen } from './components/TourismScreen';
import ErpLayout from './components/erp/ErpLayout';
import CrmLayout from './components/crm/CrmLayout';
import type {
  CurrencyCode,
  EditorialArticle,
  InquiryPreset,
  PropertyListing,
  ScreenId,
} from './types/editorial';

// Tu App de antes, sin cambios, ahora con el nombre Portada
function Portada() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('editorial');
  const [currency, setCurrency] = useState<CurrencyCode>('MXN');
  const [selectedArticle, setSelectedArticle] = useState<EditorialArticle | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);

  const openInquiry = (preset?: InquiryPreset) => {
    setInquiryPreset(preset ?? null);
    setInquiryOpen(true);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (inquiryOpen) {
        setInquiryOpen(false);
      } else if (selectedProperty) {
        setSelectedProperty(null);
      } else if (selectedArticle) {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inquiryOpen, selectedProperty, selectedArticle]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#0D0D0D]">
      <Header
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        onOpenInquiry={() => openInquiry()}
      />

      <main className="flex-1">
        {activeScreen === 'editorial' && (
          <HomeScreen
            currency={currency}
            onNavigate={setActiveScreen}
            onSelectArticle={setSelectedArticle}
            onSelectProperty={setSelectedProperty}
          />
        )}

        {activeScreen === 'real-estate' && (
          <RealEstateScreen
            currency={currency}
            onChangeCurrency={setCurrency}
            onSelectProperty={setSelectedProperty}
            onOpenInquiry={openInquiry}
          />
        )}

        {activeScreen === 'infrastructure' && (
          <InfrastructureScreen
            currency={currency}
            onSelectArticle={setSelectedArticle}
            onOpenInquiry={openInquiry}
          />
        )}

        {activeScreen === 'tourism' && (
          <TourismScreen
            onSelectArticle={setSelectedArticle}
            onOpenInquiry={openInquiry}
          />
        )}
      </main>

      <Footer
        onNavigate={setActiveScreen}
        onOpenInquiry={() => openInquiry()}
      />
      <a
        href="#/erp"
        className="fixed bottom-6 right-6 z-40 rounded-md bg-[#0D0D0D] px-5 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-[#8a6a1f] transition hover:bg-[#2a2a2a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a1f]"
      >
        Acceso ERP →
      </a>

      <ArticleReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenInquiry={openInquiry}
      />

      <PropertyDetailModal
        property={selectedProperty}
        currency={currency}
        onClose={() => setSelectedProperty(null)}
        onOpenInquiry={openInquiry}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        preset={inquiryPreset}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}

// Nuevo App: reparte las rutas (portada en "/" y ERP en "/erp")
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Portada />} />
        <Route path="/erp/*" element={<ErpLayout />} />
        <Route path="/crm/*" element={<CrmLayout />} />
      </Routes>
    </HashRouter>
  );
}
