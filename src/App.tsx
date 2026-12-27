import { useCallback, useEffect, useState } from 'react';
import { AdminModal } from './components/AdminModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GalleryAchievementsSection } from './components/GalleryAchievementsSection';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import {
  AgendaModal,
  ArticleModal,
  NewsAgendaSection,
} from './components/NewsAgendaSection';
import { PpdbSection } from './components/PpdbSection';
import { ProfileSection } from './components/ProfileSection';
import { SearchModal } from './components/SearchModal';
import { SEED_DATABASE } from './data/seedData';
import type {
  AgendaItem,
  ContactMessage,
  NewsArticle,
  PpdbApplication,
  SchoolDatabase,
  SectionId,
} from './types/school';
import {
  STORAGE_KEY,
  loadDatabaseFromStorage,
  saveDatabaseToStorage,
  type SearchResultItem,
} from './utils/schoolLogic';

export default function App() {
  const [db, setDb] = useState<SchoolDatabase>(() =>
    loadDatabaseFromStorage(SEED_DATABASE)
  );
  const [activeSection, setActiveSection] = useState<SectionId>('beranda');
  const [searchOpen, setSearchOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedAgenda, setSelectedAgenda] = useState<AgendaItem | null>(null);

  useEffect(() => {
    saveDatabaseToStorage(db);
  }, [db]);

  useEffect(() => {
    document.title = `${db.settings.name} — ${db.settings.tagline}`;
  }, [db.settings.name, db.settings.tagline]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setAdminOpen(false);
        setSelectedArticle(null);
        setSelectedAgenda(null);
      } else if (
        (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement) &&
        !(e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds: SectionId[] = [
      'beranda',
      'profil',
      'berita',
      'agenda',
      'galeri',
      'ppdb',
      'kontak',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35] }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSearchSelect = useCallback(
    (result: SearchResultItem) => {
      if (result.type === 'Berita') {
        const found = db.news.find((n) => n.id === result.rawId);
        if (found) {
          setSelectedArticle(found);
          return;
        }
      }
      if (result.type === 'Agenda') {
        const found = db.agenda.find((a) => a.id === result.rawId);
        if (found) {
          setSelectedAgenda(found);
          return;
        }
      }
      scrollToSection(result.targetSection);
    },
    [db.agenda, db.news, scrollToSection]
  );

  const handleSubmitPpdb = useCallback((app: PpdbApplication) => {
    setDb((prev) => ({
      ...prev,
      ppdbApplications: [app, ...prev.ppdbApplications],
    }));
  }, []);

  const handleSubmitMessage = useCallback((message: ContactMessage) => {
    setDb((prev) => ({
      ...prev,
      messages: [message, ...prev.messages],
    }));
  }, []);

  const handleResetDemo = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage quota errors
    }
    setDb(SEED_DATABASE);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        schoolName={db.settings.name}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenSettings={() => setAdminOpen(true)}
      />

      <main className="flex-1">
        <HeroSlider
          slides={db.slides}
          settings={db.settings}
          staffCount={db.staff.length}
          achievementCount={db.achievements.length}
          onNavigate={scrollToSection}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSettings={() => setAdminOpen(true)}
        />

        <ProfileSection
          settings={db.settings}
          facilities={db.facilities}
          programs={db.programs}
          staff={db.staff}
        />

        <NewsAgendaSection
          news={db.news}
          agenda={db.agenda}
          onOpenArticle={setSelectedArticle}
          onOpenAgenda={setSelectedAgenda}
        />

        <GalleryAchievementsSection
          gallery={db.gallery}
          achievements={db.achievements}
        />

        <PpdbSection
          settings={db.settings}
          applications={db.ppdbApplications}
          onSubmitApplication={handleSubmitPpdb}
        />

        <ContactSection
          settings={db.settings}
          onSubmitMessage={handleSubmitMessage}
        />
      </main>

      <Footer
        settings={db.settings}
        onNavigate={scrollToSection}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <SearchModal
        open={searchOpen}
        db={db}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchSelect}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <AgendaModal
        item={selectedAgenda}
        onClose={() => setSelectedAgenda(null)}
      />

      <AdminModal
        open={adminOpen}
        db={db}
        onClose={() => setAdminOpen(false)}
        onUpdateDb={(updater) => setDb((prev) => updater(prev))}
        onResetDemo={handleResetDemo}
      />
    </div>
  );
}
