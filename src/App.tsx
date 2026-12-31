import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TracksSection } from './components/TracksSection';
import { PublicationSection } from './components/PublicationSection';
import { PublicationDetailsPage } from './components/PublicationDetailsPage';
import { CommitteesSection } from './components/CommitteesSection';
import { CountdownBanner } from './components/CountdownBanner';
import { VenueContactSection } from './components/VenueContactSection';
import { Footer } from './components/Footer';
import {
  TrackDetailModal,
  SubmitPaperModal,
} from './components/ConferenceModals';
import type { TechnicalTrack } from './data/conferenceData';
import { useUserActivity } from './hooks/useUserActivity';

const PUBLICATION_DETAILS_PATH = '/publication-details';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function App() {
  const isUiVisible = useUserActivity(3000);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined'
      ? normalizePath(window.location.pathname)
      : '/'
  );
  const [selectedTrack, setSelectedTrack] = useState<TechnicalTrack | null>(null);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [submitInitialTrack, setSubmitInitialTrack] = useState<string | undefined>(
    undefined
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem('icast-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const isPublicationDetailsPage = currentPath === PUBLICATION_DETAILS_PATH;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('icast-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToPath = useCallback((nextPath: string, hash?: string) => {
    const normalized = normalizePath(nextPath);
    const targetUrl = hash ? `${normalized}${hash}` : normalized;
    if (
      window.location.pathname + window.location.hash !== targetUrl
    ) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(normalized);

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionHref: string) => {
      const normalizedHash = sectionHref.startsWith('#')
        ? sectionHref
        : `#${sectionHref}`;
      navigateToPath('/', normalizedHash);
    },
    [navigateToPath]
  );

  const handleOpenSubmit = (trackTitle?: string) => {
    setSubmitInitialTrack(trackTitle);
    setSelectedTrack(null);
    setSubmitModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F6] dark:bg-black text-[#475569] dark:text-neutral-100 transition-colors duration-300">
      <Navbar
        isDark={isDark}
        isVisible={isPublicationDetailsPage ? true : isUiVisible}
        forceSolid={isPublicationDetailsPage}
        forcedActiveSection={isPublicationDetailsPage ? '#guidelines' : undefined}
        onNavigateSection={handleNavigateSection}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenSubmitModal={() => handleOpenSubmit()}
      />

      <main className="flex-1">
        {isPublicationDetailsPage ? (
          <PublicationDetailsPage
            onBackHome={() => navigateToPath('/')}
            onOpenSubmitModal={() => handleOpenSubmit()}
          />
        ) : (
          <>
            <HeroSection isVisible={isUiVisible} />
            <TracksSection onSelectTrack={setSelectedTrack} />
            <PublicationSection
              onOpenSubmitModal={() => handleOpenSubmit()}
              onOpenDetailsPage={() => navigateToPath(PUBLICATION_DETAILS_PATH)}
            />
            <CommitteesSection />
            <CountdownBanner onOpenSubmitModal={() => handleOpenSubmit()} />
            <VenueContactSection />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      {/* Interactive Modals */}
      <TrackDetailModal
        track={selectedTrack}
        onClose={() => setSelectedTrack(null)}
        onSubmitToTrack={(trackTitle) => handleOpenSubmit(trackTitle)}
      />

      <SubmitPaperModal
        open={submitModalOpen}
        initialTrack={submitInitialTrack}
        onClose={() => setSubmitModalOpen(false)}
      />
    </div>
  );
}

export default App;
