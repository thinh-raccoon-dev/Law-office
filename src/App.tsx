import { useCallback, useEffect, useState } from 'react';
import { PRACTICE_AREAS } from './data/firmData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PracticeAreas } from './components/PracticeAreas';
import { SelectedMatters } from './components/SelectedMatters';
import { EngagementProcess } from './components/EngagementProcess';
import { TeamSection } from './components/TeamSection';
import { EthicsAndReviews } from './components/EthicsAndReviews';
import { LegalInsights } from './components/LegalInsights';
import { ConsultationForm } from './components/ConsultationForm';
import { Footer } from './components/Footer';
import { NoirEdition } from './components/noir/NoirEdition';
import { EditionSwitcher, type SiteEdition } from './components/EditionSwitcher';

function getInitialEdition(): SiteEdition {
  if (typeof window === 'undefined') return 'noir';
  const params = new URLSearchParams(window.location.search);
  const query = params.get('edition');
  if (query === 'minimal' || query === '1') return 'minimal';
  return 'noir';
}

export function App() {
  const [edition, setEdition] = useState<SiteEdition>(getInitialEdition);
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(PRACTICE_AREAS[0].id);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('edition', edition);
    window.history.replaceState({}, '', url.toString());
  }, [edition]);

  const handleEditionChange = useCallback((nextEdition: SiteEdition) => {
    setEdition(nextEdition);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToConsult = useCallback((practiceId?: string) => {
    if (practiceId) {
      setSelectedPracticeId(practiceId);
    }
    const target = document.getElementById('dat-lich');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setFocusTrigger((count) => count + 1);
  }, []);

  return (
    <>
      <EditionSwitcher edition={edition} onChange={handleEditionChange} />

      {edition === 'noir' ? (
        <NoirEdition />
      ) : (
        <>
          <a href="#main-content" className="skip-link">
            Chuyển tới nội dung chính
          </a>

          <Header onBookClick={() => scrollToConsult()} />

          <main id="main-content">
            <Hero onBookClick={() => scrollToConsult()} />
            <PracticeAreas onSelectPracticeForConsult={(id) => scrollToConsult(id)} />
            <SelectedMatters />
            <EngagementProcess />
            <TeamSection onRequestPartnerConsult={() => scrollToConsult()} />
            <EthicsAndReviews />
            <LegalInsights onConsultFromArticle={() => scrollToConsult()} />
            <ConsultationForm
              selectedPracticeId={selectedPracticeId}
              focusTrigger={focusTrigger}
            />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}
