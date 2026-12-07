'use client';

import React, { useEffect, useRef, useState } from 'react';
import { universityCareersData } from '@/data/careers';
import {
  initialProfessorsTierList,
  ProfessorDifficulty,
  ProfessorSeniority,
  ProfessorTier,
  StudentReview,
  TierListProfessor,
} from '@/data/professors-tierlist';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageSquarePlus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react';

interface CareersHomeViewProps {
  onSelectCourse: (careerId: string, courseId: string) => void;
  onOpenDocentes?: () => void;
  onOpenExams?: () => void;
}

const STORAGE_KEY = 'roadmap_uc_professors_tierlist_v5';

const TIER_ORDER: Record<ProfessorTier, number> = { S: 0, A: 1, B: 2, C: 3 };

const TIER_META: Record<
  ProfessorTier,
  { label: string; badgeClass: string; rowGlow: string }
> = {
  S: {
    label: 'S',
    badgeClass:
      'bg-emerald-300/15 text-emerald-200 border-emerald-200/30 shadow-[0_0_30px_-8px_rgba(130,170,135,0.45)]',
    rowGlow: 'border-emerald-200/15',
  },
  A: {
    label: 'A',
    badgeClass: 'bg-white/[0.1] text-white border-white/20',
    rowGlow: 'border-white/[0.08]',
  },
  B: {
    label: 'B',
    badgeClass: 'bg-amber-200/10 text-amber-200 border-amber-200/20',
    rowGlow: 'border-white/[0.07]',
  },
  C: {
    label: 'C',
    badgeClass: 'bg-zinc-800/80 text-zinc-400 border-zinc-700',
    rowGlow: 'border-white/[0.06]',
  },
};

const ProfessorAvatar: React.FC<{
  prof: TierListProfessor;
  sizeClass?: string;
  highlight?: boolean;
}> = ({ prof, sizeClass = 'w-14 h-14', highlight = false }) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const src =
    !prof.avatarUrl || failedUrl === prof.avatarUrl
      ? '/default-avatar.svg'
      : prof.avatarUrl;

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden flex items-center justify-center shrink-0 border transition-transform ${highlight
        ? 'border-emerald-200/40 ring-4 ring-emerald-200/10'
        : 'border-white/[0.14]'
        } bg-[#141714]`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={prof.full_name}
        onError={() => setFailedUrl(prof.avatarUrl)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const RevealOnScroll: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
        } ${className}`}
    >
      {children}
    </div>
  );
};

interface HeroSlide {
  id: string;
  pill: string;
  tabLabel: string;
  line1Prefix: string;
  line1Italic: string;
  line2Italic: string;
  line2Suffix: string;
  subtitle: string;
  ctaLabel: string;
  action: 'docentes' | 'roadmaps' | 'examenes' | 'directory';
  secondaryCtaLabel: string;
  secondaryAction: 'rate' | 'upload' | 'directory';
  comingSoon?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'docentes',
    pill: 'Tier List Docentes · UC',
    tabLabel: 'Docentes',
    line1Prefix: 'Tenemos ',
    line1Italic: 'la lista',
    line2Italic: 'de docentes',
    line2Suffix: ' de la UC',
    subtitle:
      'Reseñas reales de estudiantes: nivel de dificultad, nivel de exigencia y flexibilidad en evaluaciones, consejos clave y su puesto en el Tier List.',
    ctaLabel: 'Explorar Docentes',
    action: 'docentes',
    secondaryCtaLabel: 'Calificar un Docente',
    secondaryAction: 'rate',
  },
  {
    id: 'rutas',
    pill: 'Rutas de Estudio · Próximamente',
    tabLabel: 'Rutas de Estudio',
    line1Prefix: 'Muy pronto ',
    line1Italic: 'todas las',
    line2Italic: 'rutas de estudios',
    line2Suffix: ' paso a paso',
    subtitle:
      'Mallas curriculares completas, primeros principios y árboles de aprendizaje para dominar cada ciclo de tu carrera.',
    ctaLabel: 'Próximamente',
    action: 'roadmaps',
    secondaryCtaLabel: 'Explorar Docentes',
    secondaryAction: 'directory',
    comingSoon: true,
  },
  {
    id: 'examenes',
    pill: 'Exámenes & Balotarios · Próximamente',
    tabLabel: 'Exámenes',
    line1Prefix: 'Muy pronto ',
    line1Italic: 'exámenes',
    line2Italic: 'y balotarios',
    line2Suffix: ' reales',
    subtitle:
      'Consolidados C1, parciales EP, C2 y finales EF compartidos por estudiantes de ciclos anteriores.',
    ctaLabel: 'Próximamente',
    action: 'examenes',
    secondaryCtaLabel: 'Explorar Docentes',
    secondaryAction: 'directory',
    comingSoon: true,
  },
  {
    id: 'ecosistema',
    pill: 'Ecosistema Estudiantil · UC',
    tabLabel: 'Todo Roadmap UC',
    line1Prefix: 'Todo lo que ',
    line1Italic: 'necesitas ',
    line2Italic: 'para aprobar ',
    line2Suffix: 'en la UC',
    subtitle:
      'Por ahora nuestro enfoque está 100% en reseñas y Tier List de docentes; pronto sumaremos rutas de estudio y exámenes.',
    ctaLabel: 'Explorar Plataforma',
    action: 'directory',
    secondaryCtaLabel: 'Subir Material',
    secondaryAction: 'upload',
  },
];

export const CareersHomeView: React.FC<CareersHomeViewProps> = ({
  onSelectCourse,
  onOpenDocentes,
  onOpenExams,
}) => {
  const [professors, setProfessors] = useState<TierListProfessor[]>(initialProfessorsTierList);
  const [viewMode, setViewMode] = useState<'landing' | 'directory' | 'detail'>('landing');
  const [previousView, setPreviousView] = useState<'landing' | 'directory'>('landing');
  const [selectedDetailProfId, setSelectedDetailProfId] = useState<string>(
    initialProfessorsTierList[0].id
  );
  const [selectedDetailCourse, setSelectedDetailCourse] = useState<string>('');

  // Filters
  const [selectedCareer, setSelectedCareer] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedSeniority, setSelectedSeniority] = useState<'all' | ProfessorSeniority>('all');
  const [selectedTier, setSelectedTier] = useState<'all' | ProfessorTier>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | ProfessorDifficulty>('all');
  const [plagiarismFilter, setPlagiarismFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [selectedCampus, setSelectedCampus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'tier' | 'rating' | 'reviews' | 'newest'>('tier');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [directoryLayout, setDirectoryLayout] = useState<'cards' | 'tierlist'>('cards');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [heroSlide, setHeroSlide] = useState<number>(0);

  // Modals
  const [isCareersModalOpen, setIsCareersModalOpen] = useState(false);
  const [upvotedIds, setUpvotedIds] = useState<Set<string>>(new Set());

  const activeDetailProf =
    professors.find((p) => p.id === selectedDetailProfId) || professors[0];

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCycle, setReviewCycle] = useState('Ciclo IV');
  const [reviewCourse, setReviewCourse] = useState('');
  const [reviewDifficulty, setReviewDifficulty] = useState<ProfessorDifficulty>('Intermedio');
  const [reviewAllowsPlagiarism, setReviewAllowsPlagiarism] = useState<boolean>(false);
  const [reviewTierVote, setReviewTierVote] = useState<ProfessorTier>('A');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState('');

  // Footer suggestion
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProfessors(parsed);
          }
        }
      } catch (e) {
        console.error('Error loading professors tier list:', e);
      }
    });
  }, []);

  const persistProfessors = (next: TierListProfessor[]) => {
    setProfessors(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error('Error saving professors tier list:', e);
    }
  };

  const careersList = ['all', ...Array.from(new Set(professors.map((p) => p.career)))];
  const coursesList = ['all', ...Array.from(new Set(professors.flatMap((p) => p.courses)))];
  const campusesList = ['all', ...Array.from(new Set(professors.map((p) => p.campus)))];

  const filteredProfessors = professors
    .filter((prof) => {
      const matchesCareer = selectedCareer === 'all' || prof.career === selectedCareer;
      const matchesCourse =
        selectedCourse === 'all' || prof.courses.includes(selectedCourse);
      const matchesSeniority =
        selectedSeniority === 'all' || prof.seniority === selectedSeniority;
      const matchesTier = selectedTier === 'all' || prof.tier === selectedTier;
      const matchesDiff = selectedDifficulty === 'all' || prof.difficulty === selectedDifficulty;
      const matchesPlagiarism =
        plagiarismFilter === 'all' ||
        (plagiarismFilter === 'yes' && prof.allowsPlagiarism) ||
        (plagiarismFilter === 'no' && !prof.allowsPlagiarism);
      const matchesCampus = selectedCampus === 'all' || prof.campus === selectedCampus;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        prof.full_name.toLowerCase().includes(q) ||
        prof.career.toLowerCase().includes(q) ||
        prof.campus.toLowerCase().includes(q) ||
        prof.courses.some((c) => c.toLowerCase().includes(q)) ||
        prof.reviews.some((r) => r.comment.toLowerCase().includes(q));

      return (
        matchesCareer &&
        matchesCourse &&
        matchesSeniority &&
        matchesTier &&
        matchesDiff &&
        matchesPlagiarism &&
        matchesCampus &&
        matchesSearch
      );
    })
    .sort((a, b) => {
      if (sortBy === 'tier') return TIER_ORDER[a.tier] - TIER_ORDER[b.tier];
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews.length - a.reviews.length;
      if (sortBy === 'newest') return a.yearsExperience - b.yearsExperience;
      return 0;
    });

  const resetFilters = () => {
    setSelectedCareer('all');
    setSelectedCourse('all');
    setSelectedSeniority('all');
    setSelectedTier('all');
    setSelectedDifficulty('all');
    setPlagiarismFilter('all');
    setSelectedCampus('all');
    setSearchQuery('');
    setSortBy('tier');
  };

  const goToDirectory = (careerFilter?: string) => {
    if (careerFilter) {
      setSelectedCareer(careerFilter);
    }
    setViewMode('directory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const carouselPool = professors;
  const safeIndex = activeIndex % carouselPool.length;
  const prevIndex = (safeIndex - 1 + carouselPool.length) % carouselPool.length;
  const nextIndex = (safeIndex + 1) % carouselPool.length;
  const visibleTriplet = [
    { prof: carouselPool[prevIndex], position: 'left' as const },
    { prof: carouselPool[safeIndex], position: 'center' as const },
    { prof: carouselPool[nextIndex], position: 'right' as const },
  ];

  const row1 = professors;
  const row2 = [...professors.slice(3), ...professors.slice(0, 3)];
  const row3 = [...professors.slice(5), ...professors.slice(0, 5)];

  const openProfessorModal = (prof: TierListProfessor, openForm = false) => {
    setPreviousView(viewMode === 'directory' ? 'directory' : 'landing');
    setSelectedDetailProfId(prof.id);
    setSelectedDetailCourse(prof.courses[0] || '');
    setReviewCourse(prof.courses[0] || '');
    setReviewDifficulty(prof.difficulty);
    setReviewAllowsPlagiarism(prof.allowsPlagiarism);
    setReviewTierVote(prof.tier);
    setReviewRating(5);
    setReviewComment('');
    setShowReviewForm(openForm);
    setViewMode('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpvoteReview = (profId: string, reviewId: string) => {
    const key = `${profId}:${reviewId}`;
    const already = upvotedIds.has(key);
    const nextSet = new Set(upvotedIds);
    if (already) nextSet.delete(key);
    else nextSet.add(key);
    setUpvotedIds(nextSet);

    const updated = professors.map((p) => {
      if (p.id !== profId) return p;
      return {
        ...p,
        reviews: p.reviews.map((r) =>
          r.id === reviewId
            ? { ...r, helpfulCount: Math.max(0, r.helpfulCount + (already ? -1 : 1)) }
            : r
        ),
      };
    });
    persistProfessors(updated);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDetailProf || !reviewComment.trim()) return;

    const newReview: StudentReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim() || 'Estudiante UC',
      cycle: reviewCycle,
      course: reviewCourse || activeDetailProf.courses[0] || 'Curso UC',
      rating: reviewRating,
      difficulty: reviewDifficulty,
      allowsPlagiarism: reviewAllowsPlagiarism,
      tierVote: reviewTierVote,
      comment: reviewComment.trim(),
      helpfulCount: 1,
      date: new Date().toISOString().split('T')[0],
    };

    const updated = professors.map((p) => {
      if (p.id !== activeDetailProf.id) return p;
      const allReviews = [newReview, ...p.reviews];
      const avgRating =
        Math.round(
          (allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length) * 10
        ) / 10;
      const yesCount = allReviews.filter((r) => r.allowsPlagiarism).length;
      const allowsPlagiarism = yesCount > allReviews.length / 2;

      return {
        ...p,
        rating: avgRating,
        allowsPlagiarism,
        difficulty: reviewDifficulty,
        tier: reviewTierVote,
        reviews: allReviews,
      };
    });

    persistProfessors(updated);
    setReviewComment('');
    setShowReviewForm(false);
  };

  const scrollToSection = (id: string) => {
    if (viewMode !== 'landing') {
      setViewMode('landing');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen bg-[#080908] text-zinc-100 font-sans selection:bg-emerald-200/20 selection:text-white overflow-x-hidden">
      {/* Top Atmospheric Radial Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(128,166,134,0.18),transparent_70%)] animate-glow-pulse z-0" />

      {/* 1. Floating Pill Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#080908]/75 border-b border-white/[0.05]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              setViewMode('landing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <span className="text-base sm:text-lg font-medium tracking-tight text-white">
              roadmap<span className="font-serif italic text-zinc-400 font-normal">.uc</span>
            </span>
          </button>

          {/* Center Floating Pill Nav */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] p-1">
            <button
              onClick={() => {
                setViewMode('landing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${viewMode === 'landing'
                ? 'bg-white/[0.1] text-white'
                : 'text-zinc-400 hover:text-white'
                }`}
            >
              Inicio
            </button>
            <button
              onClick={() => goToDirectory()}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${viewMode === 'directory'
                ? 'bg-white/[0.1] text-white'
                : 'text-zinc-400 hover:text-white'
                }`}
            >
              Directorio &amp; Filtros
            </button>
            <button
              onClick={() => scrollToSection('consejos')}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Consejos
            </button>
            <button
              onClick={() => setIsCareersModalOpen(true)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Carreras
            </button>
            {onOpenExams && (
              <button
                onClick={onOpenExams}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Exámenes
              </button>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsSearchOpen((prev) => !prev);
                if (viewMode !== 'directory') setViewMode('directory');
              }}
              className="px-3 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Buscar</span>
            </button>
            <button
              onClick={() => openProfessorModal(carouselPool[safeIndex], true)}
              className="px-4 py-1.5 rounded-full text-xs font-medium bg-white text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer shadow-sm"
            >
              Calificar Docente
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div className="border-t border-white/[0.06] bg-[#0b0d0b]/95 px-4 py-3">
            <div className="max-w-xl mx-auto relative flex items-center">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar docente, carrera, curso o sede..."
                autoFocus
                className="w-full pl-10 pr-9 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-200/30"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-zinc-500 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ================================================================= */}
      {/* VIEW A: LANDING PAGE (ARTFOLIO STYLE)                             */}
      {/* ================================================================= */}
      {viewMode === 'landing' ? (
        <>
          {/* Full-Viewport Animated Hero Carousel Section */}
          <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center py-12">
            {/* Animated Slide Content */}
            <div
              key={HERO_SLIDES[heroSlide].id}
              className="animate-hero-slide flex flex-col items-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/[0.1] px-4 py-1.5 text-[11px] font-medium text-zinc-300 mb-7">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${HERO_SLIDES[heroSlide].comingSoon
                    ? 'bg-amber-300'
                    : 'bg-emerald-300 animate-pulse'
                    }`}
                />
                <span>{HERO_SLIDES[heroSlide].pill}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-[66px] font-medium text-white tracking-tight leading-[1.06]">
                {HERO_SLIDES[heroSlide].line1Prefix}
                <span className="font-serif italic text-zinc-300 font-normal">
                  {HERO_SLIDES[heroSlide].line1Italic}
                </span>
                <br />
                <span className="font-serif italic text-zinc-200 font-normal">
                  {HERO_SLIDES[heroSlide].line2Italic}
                </span>
                {HERO_SLIDES[heroSlide].line2Suffix}
              </h1>

              <p className="mt-5 text-xs sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
                {HERO_SLIDES[heroSlide].subtitle}
              </p>

              {/* Hero Primary Action + Slide Switcher */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {HERO_SLIDES[heroSlide].comingSoon ? (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-300/10 border border-amber-200/25 text-xs font-medium text-amber-200">
                    <span>Próximamente disponible</span>
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      const action = HERO_SLIDES[heroSlide].action;
                      if (action === 'docentes') scrollToSection('docentes-destacados');
                      else goToDirectory();
                    }}
                    className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-all cursor-pointer group shadow-lg"
                  >
                    <span>{HERO_SLIDES[heroSlide].ctaLabel}</span>
                    <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                )}

                <button
                  onClick={() => {
                    const sec = HERO_SLIDES[heroSlide].secondaryAction;
                    if (sec === 'rate') openProfessorModal(carouselPool[safeIndex], true);
                    else if (sec === 'upload' && onOpenExams) onOpenExams();
                    else goToDirectory();
                  }}
                  className="px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs font-medium text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  {HERO_SLIDES[heroSlide].secondaryCtaLabel}
                </button>
              </div>
            </div>

            {/* Interactive Carousel Pills */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] p-1.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroSlide;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setHeroSlide(idx)}
                    className={`px-3.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 ${isActive
                      ? 'bg-white/[0.12] text-white shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                  >
                    <span>{slide.tabLabel}</span>
                    {slide.comingSoon && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-amber-300/15 text-amber-200 border border-amber-200/25">
                        Pronto
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Scroll Down Cue */}
            <button
              onClick={() => scrollToSection('docentes-destacados')}
              className="mt-12 inline-flex flex-col items-center gap-1 text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer animate-float-slow"
            >
              <span>Desliza para explorar</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </section>

          {/* Featured 3-Card Professor Carousel */}
          <RevealOnScroll>
            <section id="docentes-destacados" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-16">
              <div className="relative flex items-center justify-center">
                <button
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + carouselPool.length) % carouselPool.length
                    )
                  }
                  aria-label="Docente anterior"
                  className="hidden md:flex absolute -left-3 z-20 w-8 h-8 rounded-full bg-[#121512] border border-white/[0.12] items-center justify-center text-zinc-300 hover:text-white hover:border-white/25 transition-all cursor-pointer shadow-lg"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full items-stretch">
                  {visibleTriplet.map(({ prof, position }) => {
                    const isCenter = position === 'center';
                    return (
                      <div
                        key={`${prof.id}-${position}`}
                        onClick={() => openProfessorModal(prof)}
                        className={`group relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer border ${isCenter
                          ? 'bg-[radial-gradient(ellipse_at_center,rgba(130,170,135,0.22)_0%,rgba(14,17,15,0.96)_72%)] border-emerald-200/20 shadow-[0_0_70px_-20px_rgba(130,170,135,0.28)] md:-translate-y-1'
                          : 'bg-[#0d0f0d]/90 border-white/[0.07] hover:border-white/[0.15] opacity-85 hover:opacity-100'
                          }`}
                      >
                        {/* Top Row */}
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-1.5">
                            <span
                              title={prof.career}
                              className="w-6 h-6 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-400"
                            >
                              <GraduationCap className="w-3 h-3" />
                            </span>
                            <span
                              title={prof.campus}
                              className="w-6 h-6 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-zinc-400"
                            >
                              <MapPin className="w-3 h-3" />
                            </span>
                            <span className="px-2 h-6 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center gap-1 text-[10px] text-zinc-300">
                              <Star className="w-2.5 h-2.5 fill-amber-300 text-amber-300" />
                              {prof.rating.toFixed(1)}
                            </span>
                          </div>

                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${TIER_META[prof.tier].badgeClass
                              }`}
                          >
                            Tier {prof.tier}
                          </span>
                        </div>

                        {/* Center Photo & Info */}
                        <div className="text-center flex flex-col items-center">
                          <ProfessorAvatar
                            prof={prof}
                            sizeClass="w-16 h-16"
                            highlight={isCenter}
                          />

                          <h2 className="mt-3 text-sm sm:text-base font-medium text-white tracking-tight leading-snug">
                            {prof.full_name}
                          </h2>
                          <span className="text-[11px] text-zinc-500 mt-0.5">
                            {prof.career} · {prof.seniority === 'nuevo' ? 'Nuevo' : 'Antiguo'}
                          </span>

                          <p className="mt-3 text-xs text-zinc-400 leading-relaxed line-clamp-3">
                            {prof.bio}
                          </p>
                        </div>

                        {/* Bottom Stat Pills + "Ver más" */}
                        <div className="mt-5 pt-4 border-t border-white/[0.06] space-y-3">
                          <div className="flex items-center justify-center gap-1.5 flex-wrap">
                            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 font-medium">
                              {prof.difficulty}
                            </span>
                            <span
                              className={`px-2.5 py-1 rounded-md border text-[10px] font-medium ${prof.allowsPlagiarism
                                ? 'bg-emerald-300/10 border-emerald-200/20 text-emerald-200'
                                : 'bg-rose-300/10 border-rose-200/20 text-rose-200'
                                }`}
                            >
                              Plagio: {prof.allowsPlagiarism ? 'Sí' : 'No'}
                            </span>
                            <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 font-medium">
                              {prof.reviews.length} Reseñas
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              goToDirectory(prof.career);
                            }}
                            className="w-full py-1.5 rounded-full bg-white/[0.05] hover:bg-white text-zinc-200 hover:text-zinc-950 border border-white/[0.1] text-[11px] font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <span>Ver más de {prof.career}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => setActiveIndex((prev) => (prev + 1) % carouselPool.length)}
                  aria-label="Siguiente docente"
                  className="hidden md:flex absolute -right-3 z-20 w-8 h-8 rounded-full bg-[#121512] border border-white/[0.12] items-center justify-center text-zinc-300 hover:text-white hover:border-white/25 transition-all cursor-pointer shadow-lg"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Mobile Carousel Controls */}
              <div className="flex items-center justify-center gap-3 mt-5 md:hidden">
                <button
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + carouselPool.length) % carouselPool.length
                    )
                  }
                  className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-zinc-300"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] text-zinc-500">
                  {safeIndex + 1} / {carouselPool.length}
                </span>
                <button
                  onClick={() => setActiveIndex((prev) => (prev + 1) % carouselPool.length)}
                  className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-zinc-300"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* CTA to Full Filterable Directory */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => goToDirectory()}
                  className="inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-medium text-white transition-all cursor-pointer group"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Ver todos los docentes y filtrar por carrera</span>
                  <span className="w-6 h-6 rounded-full bg-white text-zinc-950 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </section>
          </RevealOnScroll>

          {/* Multi-Row Visual Photo Mosaic (Artfolio Full-Bleed Style) */}
          <RevealOnScroll delayMs={100}>
            <section id="consejos" className="relative z-10 py-10 overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-40 bg-gradient-to-r from-[#080908] via-[#080908]/85 to-transparent z-20" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-40 bg-gradient-to-l from-[#080908] via-[#080908]/85 to-transparent z-20" />

              <div className="space-y-3.5">
                {[row1, row2, row3].map((row, rowIdx) => {
                  const marqueeItems = [...row, ...row];
                  return (
                    <div key={rowIdx} className="overflow-hidden">
                      <div
                        className={`flex w-max gap-3.5 hover:[animation-play-state:paused] ${rowIdx % 2 === 0 ? 'animate-marquee-left' : 'animate-marquee-right'
                          }`}
                      >
                        {marqueeItems.map((prof, idx) => (
                          <button
                            key={`${prof.id}-${rowIdx}-${idx}`}
                            onClick={() => openProfessorModal(prof)}
                            className="group relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border border-white/[0.1] hover:border-emerald-200/35 bg-[#0e110e] shrink-0 transition-all duration-300 cursor-pointer"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={prof.avatarUrl || '/default-avatar.svg'}
                              alt={prof.full_name}
                              onError={(e) => {
                                const target = e.currentTarget;
                                if (!target.src.endsWith('/default-avatar.svg')) {
                                  target.src = '/default-avatar.svg';
                                }
                              }}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Subtle hover caption */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 text-left">
                              <span className="text-[10px] font-medium text-emerald-200">
                                Tier {prof.tier} · {prof.difficulty}
                              </span>
                              <span className="text-xs font-medium text-white truncate">
                                {prof.full_name}
                              </span>
                              <span className="text-[10px] text-zinc-300 truncate">
                                {prof.courses[0]}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </RevealOnScroll>

          {/* Editorial CTA Section */}
          <RevealOnScroll delayMs={120}>
            <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
                <div className="flex flex-col gap-5">
                  <span className="text-xs text-zinc-500 font-medium tracking-wide">
                    <span className="text-zinc-600">[uc]</span> Comunidad Estudiantil
                  </span>

                  <div className="relative w-24 h-24 rounded-full border border-white/[0.12] bg-white/[0.02] flex items-center justify-center">
                    <div className="absolute inset-1.5 rounded-full border border-dashed border-white/[0.18] animate-spin-slow" />
                    <span className="font-serif italic text-2xl text-zinc-200">uc</span>
                  </div>
                </div>

                <div className="md:text-right flex flex-col md:items-end">
                  <span className="text-xs text-zinc-400 mb-2">Ayuda a otros ciclos</span>
                  <h2 className="text-4xl sm:text-5xl font-medium text-white tracking-tight leading-[1.05]">
                    Califica a tu
                    <br />
                    <span className="font-serif italic text-zinc-300 font-normal">
                      Docente
                    </span>
                  </h2>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => goToDirectory()}
                      className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-xs font-medium text-zinc-300 hover:text-white transition-all cursor-pointer"
                    >
                      Ver Directorio
                    </button>
                    <button
                      onClick={() => openProfessorModal(carouselPool[safeIndex], true)}
                      className="inline-flex items-center gap-3 pl-4 pr-1.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-medium text-white transition-all cursor-pointer group"
                    >
                      <span>Escribir Reseña</span>
                      <span className="w-6 h-6 rounded-full bg-white text-zinc-950 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </RevealOnScroll>
        </>
      ) : viewMode === 'directory' ? (
        /* ================================================================= */
        /* VIEW B: FRIENDLY DIRECTORY & TIER LIST                            */
        /* ================================================================= */
        <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-20">
          {/* Top Breadcrumb & Title */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <button
                onClick={() => {
                  setViewMode('landing');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer mb-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver al inicio</span>
              </button>

              <h1 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">
                Encuentra a tu{' '}
                <span className="font-serif italic text-zinc-300 font-normal">
                  docente ideal
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">
                Busca por curso, nombre o elige un filtro rápido para ver reseñas reales.
              </p>
            </div>

            <button
              onClick={() => openProfessorModal(filteredProfessors[0] || professors[0], true)}
              className="px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold cursor-pointer flex items-center gap-1.5 self-start sm:self-auto shadow-sm"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>Calificar docente</span>
            </button>
          </div>

          {/* Friendly Search Bar + Filtros Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mb-5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="¿Qué curso o docente buscas? (ej. Discreta, Zapata, Sala Meet...)"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-[#0d0f0d] border border-white/[0.1] text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-200/35 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Subject / Course Selector */}
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                aria-label="Filtrar por asignatura"
                className={`px-4 py-3 rounded-full text-xs font-medium border transition-colors cursor-pointer focus:outline-none max-w-[230px] ${selectedCourse !== 'all'
                  ? 'bg-emerald-200/15 text-emerald-100 border-emerald-200/30'
                  : 'bg-[#0d0f0d] text-zinc-300 border-white/[0.1] hover:border-white/25'
                  }`}
              >
                {coursesList.map((course) => (
                  <option key={course} value={course} className="bg-[#0d0f0d] text-white">
                    {course === 'all' ? 'Asignatura: Todas' : course}
                  </option>
                ))}
              </select>

              <button
                onClick={() => setShowMoreFilters((prev) => !prev)}
                className={`px-4 py-3 rounded-full text-xs font-medium border transition-colors cursor-pointer flex items-center gap-2 ${showMoreFilters ||
                  selectedCareer !== 'all' ||
                  selectedCampus !== 'all' ||
                  selectedDifficulty !== 'all'
                  ? 'bg-emerald-200/15 text-emerald-100 border-emerald-200/30'
                  : 'bg-[#0d0f0d] text-zinc-300 border-white/[0.1] hover:border-white/25'
                  }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Más filtros</span>
              </button>

              {/* View Switcher: Tarjetas vs Tier List */}
              <div className="flex items-center rounded-full bg-[#0d0f0d] border border-white/[0.1] p-1">
                <button
                  onClick={() => setDirectoryLayout('cards')}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${directoryLayout === 'cards'
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                    }`}
                >
                  Tarjetas
                </button>
                <button
                  onClick={() => setDirectoryLayout('tierlist')}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${directoryLayout === 'tierlist'
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                    }`}
                >
                  Tier List
                </button>
              </div>
            </div>
          </div>

          {/* One-Click Friendly Quick Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button
              onClick={resetFilters}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${selectedTier === 'all' &&
                selectedDifficulty === 'all' &&
                plagiarismFilter === 'all' &&
                selectedSeniority === 'all' &&
                selectedCareer === 'all' &&
                selectedCourse === 'all' &&
                selectedCampus === 'all'
                ? 'bg-white text-zinc-950 border-white'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
                }`}
            >
              Todos ({professors.length})
            </button>
            <button
              onClick={() => setSelectedTier((prev) => (prev === 'S' ? 'all' : 'S'))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${selectedTier === 'S'
                ? 'bg-emerald-300/20 text-emerald-100 border-emerald-200/35'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
                }`}
            >
              Top Tier S
            </button>
            <button
              onClick={() =>
                setSelectedDifficulty((prev) => (prev === 'Fácil' ? 'all' : 'Fácil'))
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${selectedDifficulty === 'Fácil'
                ? 'bg-emerald-300/20 text-emerald-100 border-emerald-200/35'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
                }`}
            >
              Accesibles (Fácil)
            </button>
            <button
              onClick={() =>
                setPlagiarismFilter((prev) => (prev === 'yes' ? 'all' : 'yes'))
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${plagiarismFilter === 'yes'
                ? 'bg-emerald-300/20 text-emerald-100 border-emerald-200/35'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
                }`}
            >
              Flexible en Plagio
            </button>
            <button
              onClick={() =>
                setSelectedSeniority((prev) => (prev === 'nuevo' ? 'all' : 'nuevo'))
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${selectedSeniority === 'nuevo'
                ? 'bg-sky-300/20 text-sky-100 border-sky-200/35'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
                }`}
            >
              Docentes Nuevos
            </button>
            <button
              onClick={() =>
                setSelectedSeniority((prev) => (prev === 'antiguo' ? 'all' : 'antiguo'))
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${selectedSeniority === 'antiguo'
                ? 'bg-white/[0.15] text-white border-white/30'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
                }`}
            >
              Con trayectoria
            </button>
          </div>

          {/* Expandable Clean Filter Drawer */}
          {showMoreFilters && (
            <div className="rounded-2xl bg-[#0d0f0d] border border-white/[0.08] p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-hero-slide">
              <div>
                <label className="block text-[11px] text-zinc-500 mb-1.5">Carrera</label>
                <select
                  value={selectedCareer}
                  onChange={(e) => setSelectedCareer(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-zinc-200 focus:outline-none"
                >
                  {careersList.map((c) => (
                    <option key={c} value={c} className="bg-[#0d0f0d]">
                      {c === 'all' ? 'Todas las carreras' : c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-zinc-500 mb-1.5">Sede / Modalidad</label>
                <select
                  value={selectedCampus}
                  onChange={(e) => setSelectedCampus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-zinc-200 focus:outline-none"
                >
                  {campusesList.map((campus) => (
                    <option key={campus} value={campus} className="bg-[#0d0f0d]">
                      {campus === 'all' ? 'Todas las sedes' : campus}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-zinc-500 mb-1.5">Dificultad</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) =>
                    setSelectedDifficulty(e.target.value as 'all' | ProfessorDifficulty)
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-zinc-200 focus:outline-none"
                >
                  <option value="all" className="bg-[#0d0f0d]">Cualquier dificultad</option>
                  <option value="Fácil" className="bg-[#0d0f0d]">Fácil</option>
                  <option value="Intermedio" className="bg-[#0d0f0d]">Intermedio</option>
                  <option value="Avanzado" className="bg-[#0d0f0d]">Avanzado</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-zinc-500 mb-1.5">Ordenar por</label>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'tier' | 'rating' | 'reviews' | 'newest')
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs text-zinc-200 focus:outline-none"
                >
                  <option value="tier" className="bg-[#0d0f0d]">Mejor Tier (S → C)</option>
                  <option value="rating" className="bg-[#0d0f0d]">Mejor calificación</option>
                  <option value="reviews" className="bg-[#0d0f0d]">Más reseñas</option>
                  <option value="newest" className="bg-[#0d0f0d]">Docentes más nuevos</option>
                </select>
              </div>
            </div>
          )}

          {/* Results Summary */}
          <div className="flex items-center justify-between text-xs text-zinc-500 mb-4">
            <span>
              Mostrando <strong className="text-zinc-200">{filteredProfessors.length}</strong>{' '}
              {filteredProfessors.length === 1 ? 'docente' : 'docentes'}
            </span>
            {(selectedTier !== 'all' ||
              selectedDifficulty !== 'all' ||
              plagiarismFilter !== 'all' ||
              selectedSeniority !== 'all' ||
              selectedCareer !== 'all' ||
              selectedCourse !== 'all' ||
              selectedCampus !== 'all' ||
              searchQuery.trim() !== '') && (
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Restablecer</span>
                </button>
              )}
          </div>

          {/* Filtered Professors: Cards View OR Tier List View */}
          {filteredProfessors.length === 0 ? (
            <div className="rounded-2xl bg-[#0d0f0d] border border-white/[0.08] p-12 text-center">
              <p className="text-sm text-zinc-300 font-medium">
                No encontramos docentes con esos filtros
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                Prueba quitando alguno de los filtros activos o buscando otro curso.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-1.5 rounded-full bg-white text-zinc-950 text-xs font-medium cursor-pointer"
              >
                Ver todos los docentes
              </button>
            </div>
          ) : directoryLayout === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredProfessors.map((prof) => (
                <div
                  key={prof.id}
                  onClick={() => openProfessorModal(prof)}
                  className={`group rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer border ${prof.tier === 'S'
                    ? 'bg-[radial-gradient(ellipse_at_top_left,rgba(130,170,135,0.12)_0%,rgba(13,15,13,0.98)_65%)] border-white/[0.1] hover:border-emerald-200/30'
                    : 'bg-[#0d0f0d] border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                >
                  <div>
                    {/* Header: Photo + Full Name + Tier */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <ProfessorAvatar
                          prof={prof}
                          sizeClass="w-14 h-14"
                          highlight={prof.tier === 'S'}
                        />
                        <div className="min-w-0">
                          <h3 className="text-base font-medium text-white group-hover:text-emerald-100 transition-colors leading-snug">
                            {prof.full_name}
                          </h3>
                          <p className="text-xs text-emerald-200/80 font-medium mt-0.5">
                            {prof.courses[0]}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5">
                            {prof.campus}
                            {prof.classroom ? ` · ${prof.classroom}` : ''} ·{' '}
                            {prof.seniority === 'nuevo' ? 'Nuevo' : `${prof.yearsExperience} años exp.`}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${TIER_META[prof.tier].badgeClass
                          }`}
                      >
                        Tier {prof.tier}
                      </span>
                    </div>

                    {/* Bio / Consensus */}
                    <p className="mt-4 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                      {prof.bio}
                    </p>
                  </div>

                  {/* Clean Bottom Bar */}
                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center gap-1.5 text-zinc-300">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${prof.difficulty === 'Fácil'
                            ? 'bg-emerald-300'
                            : prof.difficulty === 'Intermedio'
                              ? 'bg-amber-300'
                              : 'bg-rose-300'
                            }`}
                        />
                        {prof.difficulty}
                      </span>

                      <span
                        className={
                          prof.allowsPlagiarism ? 'text-emerald-200' : 'text-rose-200/90'
                        }
                      >
                        Plagio: {prof.allowsPlagiarism ? 'Sí' : 'No'}
                      </span>

                      <span className="flex items-center gap-1 text-zinc-300">
                        <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                        {prof.rating.toFixed(1)}
                      </span>
                    </div>

                    <span className="text-[11px] font-medium text-zinc-400 group-hover:text-white inline-flex items-center gap-1 transition-colors">
                      Ver ficha <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Tier List Grouped View */
            <div className="space-y-3">
              {(['S', 'A', 'B', 'C'] as ProfessorTier[]).map((tierKey) => {
                const tierProfs = filteredProfessors.filter((p) => p.tier === tierKey);
                if (tierProfs.length === 0) return null;
                const meta = TIER_META[tierKey];
                return (
                  <div
                    key={tierKey}
                    className={`rounded-2xl bg-[#0d0f0d] border ${meta.rowGlow} p-3 sm:p-4 flex flex-col sm:flex-row items-stretch gap-3 sm:gap-4`}
                  >
                    <div
                      className={`sm:w-20 rounded-xl border flex sm:flex-col items-center justify-between sm:justify-center px-4 py-2.5 shrink-0 ${meta.badgeClass}`}
                    >
                      <span className="font-serif italic text-3xl leading-none">
                        {meta.label}
                      </span>
                      <span className="text-[10px] opacity-80 sm:mt-1">
                        {tierProfs.length}
                      </span>
                    </div>

                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tierProfs.map((prof) => (
                        <button
                          key={prof.id}
                          onClick={() => openProfessorModal(prof)}
                          className="text-left p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.07] hover:border-emerald-200/25 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ProfessorAvatar prof={prof} sizeClass="w-10 h-10" />
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-white group-hover:text-emerald-100 truncate">
                                {prof.full_name}
                              </div>
                              <div className="text-[11px] text-zinc-500 truncate">
                                {prof.courses[0]} · {prof.difficulty} · Plagio:{' '}
                                {prof.allowsPlagiarism ? 'Sí' : 'No'}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs text-zinc-300 flex items-center gap-1 shrink-0">
                            <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                            {prof.rating.toFixed(1)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        /* ================================================================= */
        /* VIEW C: ECOMMERCE-STYLE PROFESSOR DETAIL PAGE                     */
        /* ================================================================= */
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-20">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <button
                onClick={() => {
                  setViewMode(previousView);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer mr-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>
                  {previousView === 'directory' ? 'Volver al directorio' : 'Volver al inicio'}
                </span>
              </button>
              <span>/</span>
              <span>{activeDetailProf.career}</span>
              <span>/</span>
              <span className="text-zinc-300">{activeDetailProf.full_name}</span>
            </div>

            <button
              onClick={() => goToDirectory(activeDetailProf.career)}
              className="text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Ver más docentes de {activeDetailProf.career} →
            </button>
          </div>

          {/* Ecommerce 2-Column Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Product Gallery / Visual Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/[0.1] bg-[radial-gradient(ellipse_at_center,rgba(130,170,135,0.22)_0%,rgba(14,17,15,0.96)_72%)] flex items-center justify-center p-8">
                {/* Floating Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${TIER_META[activeDetailProf.tier].badgeClass
                      }`}
                  >
                    Tier {activeDetailProf.tier}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] border backdrop-blur-md ${activeDetailProf.seniority === 'nuevo'
                      ? 'bg-sky-300/15 border-sky-200/25 text-sky-200'
                      : 'bg-white/[0.08] border-white/[0.12] text-zinc-200'
                      }`}
                  >
                    {activeDetailProf.seniority === 'nuevo'
                      ? `Docente Nuevo · ${activeDetailProf.yearsExperience} años`
                      : `Docente Antiguo · ${activeDetailProf.yearsExperience} años`}
                  </span>
                </div>

                {/* Large Portrait */}
                <ProfessorAvatar
                  prof={activeDetailProf}
                  sizeClass="w-52 h-52 sm:w-64 sm:h-64"
                  highlight
                />

                {/* Bottom Quick Bar */}
                <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-black/50 backdrop-blur-md border border-white/[0.08] px-4 py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <MapPin className="w-3.5 h-3.5 text-emerald-200" />
                    <span>Sede {activeDetailProf.campus}</span>
                  </div>
                  <div className="flex items-center gap-1 text-white font-medium">
                    <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    <span>{activeDetailProf.rating.toFixed(1)}</span>
                    <span className="text-zinc-500 font-normal">
                      ({activeDetailProf.reviews.length})
                    </span>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip (Quick Stats like Product Thumbnails) */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#0d0f0d] border border-white/[0.08] p-3.5 text-center">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                    Dificultad
                  </div>
                  <div className="text-xs font-medium text-white mt-1">
                    {activeDetailProf.difficulty}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#0d0f0d] border border-white/[0.08] p-3.5 text-center">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                    ¿Plagio?
                  </div>
                  <div
                    className={`text-xs font-medium mt-1 ${activeDetailProf.allowsPlagiarism
                      ? 'text-emerald-200'
                      : 'text-rose-200'
                      }`}
                  >
                    {activeDetailProf.allowsPlagiarism ? 'Sí (Flexible)' : 'No (Estricto)'}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#0d0f0d] border border-white/[0.08] p-3.5 text-center">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
                    Reseñas
                  </div>
                  <div className="text-xs font-medium text-white mt-1">
                    {activeDetailProf.reviews.length} tips
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Product Info, Variants & Specs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-emerald-200/80 font-medium">
                  <span>{activeDetailProf.faculty}</span>
                  <span>·</span>
                  <span>{activeDetailProf.career}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-medium text-white tracking-tight mt-1.5">
                  {activeDetailProf.full_name}
                </h1>
                <div className="flex items-center gap-3 mt-2 text-xs text-zinc-400">
                  <span>{activeDetailProf.handle}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-zinc-200">
                    <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    {activeDetailProf.rating.toFixed(1)} de 5.0
                  </span>
                  <span>·</span>
                  <span>{activeDetailProf.reviews.length} reseñas verificadas</span>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {activeDetailProf.bio}
              </p>

              {/* Course Variants Selector */}
              <div>
                <div className="text-xs font-medium text-zinc-400 mb-2.5">
                  Cursos que dicta (selecciona para filtrar o abrir roadmap):
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeDetailProf.courses.map((course) => {
                    const isSelected = selectedDetailCourse === course;
                    return (
                      <button
                        key={course}
                        onClick={() => setSelectedDetailCourse(course)}
                        className={`px-3.5 py-2 rounded-xl text-xs border transition-all cursor-pointer ${isSelected
                          ? 'bg-white text-zinc-950 border-white font-medium'
                          : 'bg-white/[0.03] text-zinc-300 border-white/[0.09] hover:border-white/25'
                          }`}
                      >
                        {course}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specifications Table (Ecommerce Specs Style) */}
              <div className="rounded-2xl bg-[#0d0f0d] border border-white/[0.08] overflow-hidden">
                <div className="px-4 py-3 border-b border-white/[0.07] text-xs font-medium text-zinc-300 uppercase tracking-wider">
                  Características y Ficha Académica
                </div>
                <div className="divide-y divide-white/[0.06] text-xs">
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Nivel de Dificultad</span>
                    <span className="text-white font-medium">
                      {activeDetailProf.difficulty}
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Política de Plagio / Copia</span>
                    <span
                      className={`font-medium flex items-center gap-1.5 ${activeDetailProf.allowsPlagiarism
                        ? 'text-emerald-200'
                        : 'text-rose-200'
                        }`}
                    >
                      {activeDetailProf.allowsPlagiarism ? (
                        <>
                          <ShieldAlert className="w-3.5 h-3.5" /> Sí (Permite apoyo / flexible)
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-3.5 h-3.5" /> No (Estricto / Turnitin)
                        </>
                      )}
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Antigüedad en la UC</span>
                    <span className="text-white font-medium">
                      {activeDetailProf.seniority === 'nuevo' ? 'Docente Nuevo' : 'Docente Antiguo'} (
                      {activeDetailProf.yearsExperience}{' '}
                      {activeDetailProf.yearsExperience === 1 ? 'año' : 'años'})
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Posición en Tier List</span>
                    <span className="text-white font-medium">
                      Tier {activeDetailProf.tier}
                    </span>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Sede / Aula</span>
                    <span className="text-white font-medium">
                      {activeDetailProf.campus}
                      {activeDetailProf.classroom ? ` · ${activeDetailProf.classroom}` : ''}
                      {activeDetailProf.nrc ? ` (${activeDetailProf.nrc})` : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Primary Action Buttons (Ecommerce CTA Style) */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => {
                    setShowReviewForm(true);
                    document
                      .getElementById('detail-reviews')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex-1 py-3 px-6 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>Calificar y dejar reseña</span>
                </button>
                <button
                  onClick={() => onSelectCourse('ing-sistemas', 'matematica-discreta-2')}
                  className="py-3 px-6 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-medium text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Ver Roadmap del Curso</span>
                </button>
              </div>
            </div>
          </div>

          {/* Full-Width Reviews & Tips Section */}
          <div id="detail-reviews" className="mt-14 pt-10 border-t border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                  Reseñas y Consejos{' '}
                  <span className="font-serif italic text-zinc-300 font-normal">
                    de Estudiantes
                  </span>
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Opiniones reales sobre {activeDetailProf.full_name} ({activeDetailProf.reviews.length}{' '}
                  reseñas).
                </p>
              </div>

              <button
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="px-4 py-2 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
              >
                {showReviewForm ? 'Cerrar formulario' : '+ Escribir reseña'}
              </button>
            </div>

            {/* Review Form */}
            {showReviewForm && (
              <form
                onSubmit={handleSubmitReview}
                className="rounded-2xl bg-[#0d0f0d] border border-emerald-200/25 p-5 sm:p-6 space-y-4 mb-8"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      Tu alias (opcional)
                    </label>
                    <input
                      type="text"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="Ej. Estudiante IV"
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-200/40"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      Curso que llevaste
                    </label>
                    <input
                      type="text"
                      value={reviewCourse}
                      onChange={(e) => setReviewCourse(e.target.value)}
                      placeholder={activeDetailProf.courses[0]}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-200/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      Dificultad
                    </label>
                    <div className="flex gap-1.5">
                      {(['Fácil', 'Intermedio', 'Avanzado'] as const).map((d) => (
                        <button
                          type="button"
                          key={d}
                          onClick={() => setReviewDifficulty(d)}
                          className={`flex-1 py-2 rounded-xl text-[11px] border cursor-pointer transition-colors ${reviewDifficulty === d
                            ? 'bg-white text-zinc-950 border-white font-medium'
                            : 'bg-black/30 text-zinc-400 border-white/[0.08]'
                            }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      ¿Permite Plagio?
                    </label>
                    <div className="flex gap-1.5">
                      {[
                        { label: 'Sí', val: true },
                        { label: 'No', val: false },
                      ].map((opt) => (
                        <button
                          type="button"
                          key={opt.label}
                          onClick={() => setReviewAllowsPlagiarism(opt.val)}
                          className={`flex-1 py-2 rounded-xl text-[11px] border cursor-pointer transition-colors ${reviewAllowsPlagiarism === opt.val
                            ? 'bg-emerald-200/20 text-emerald-100 border-emerald-200/35 font-medium'
                            : 'bg-black/30 text-zinc-400 border-white/[0.08]'
                            }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">
                      Tu voto de Tier
                    </label>
                    <div className="flex gap-1.5">
                      {(['S', 'A', 'B', 'C'] as const).map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setReviewTierVote(t)}
                          className={`flex-1 py-2 rounded-xl text-[11px] border cursor-pointer transition-colors ${reviewTierVote === t
                            ? 'bg-white text-zinc-950 border-white font-semibold'
                            : 'bg-black/30 text-zinc-400 border-white/[0.08]'
                            }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-zinc-400 mr-1">Calificación:</span>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setReviewRating(n)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${n <= reviewRating
                            ? 'fill-amber-300 text-amber-300'
                            : 'text-zinc-700'
                            }`}
                        />
                      </button>
                    ))}
                  </div>

                  <select
                    value={reviewCycle}
                    onChange={(e) => setReviewCycle(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/[0.1] text-xs text-zinc-300 focus:outline-none"
                  >
                    {['Ciclo I', 'Ciclo II', 'Ciclo III', 'Ciclo IV', 'Ciclo V', 'Ciclo VI+'].map(
                      (c) => (
                        <option key={c} value={c} className="bg-[#0d0f0d]">
                          {c}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Escribe tu consejo: cómo califica, si revisa Turnitin, qué estudiar para su parcial..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-200/40 resize-none"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-white text-zinc-950 text-xs font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    Publicar Reseña
                  </button>
                </div>
              </form>
            )}

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeDetailProf.reviews.map((rev) => {
                const isUpvoted = upvotedIds.has(`${activeDetailProf.id}:${rev.id}`);
                return (
                  <div
                    key={rev.id}
                    className="p-5 rounded-2xl border border-white/[0.08] bg-[#0d0f0d] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div>
                          <div className="text-xs font-medium text-white">
                            {rev.author}
                          </div>
                          <div className="text-[11px] text-zinc-500">
                            {rev.cycle} · {rev.course}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-[10px] text-zinc-300">
                            {rev.difficulty}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded border text-[10px] ${rev.allowsPlagiarism
                              ? 'bg-emerald-300/10 border-emerald-200/20 text-emerald-200'
                              : 'bg-rose-300/10 border-rose-200/20 text-rose-200'
                              }`}
                          >
                            Plagio: {rev.allowsPlagiarism ? 'Sí' : 'No'}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/[0.05]">
                      <span className="text-[10px] text-zinc-600">{rev.date}</span>
                      <button
                        onClick={() => handleUpvoteReview(activeDetailProf.id, rev.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] border transition-colors cursor-pointer ${isUpvoted
                          ? 'bg-emerald-200/15 border-emerald-200/30 text-emerald-200'
                          : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white'
                          }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>Útil ({rev.helpfulCount})</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Bento Footer */}
      <footer className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-12 pt-4">
        <div className="flex items-center justify-between text-[10px] text-zinc-500 pb-3 border-t border-white/[0.06] pt-4">
          <span>+ Reseñas Verificadas</span>
          <span>+ Universidad Continental</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-2">
          <div className="lg:col-span-7 rounded-2xl bg-[radial-gradient(ellipse_at_bottom_right,rgba(130,170,135,0.08),transparent_65%),#0d0f0d] border border-white/[0.08] p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[230px]">
            <div className="pointer-events-none select-none absolute -bottom-8 right-10 font-serif italic text-[170px] leading-none text-white/[0.025]">
              uc
            </div>

            <div className="relative z-10 max-w-xs">
              <div className="text-lg font-medium text-white tracking-tight">
                roadmap<span className="font-serif italic text-zinc-400 font-normal">.uc</span>
              </div>
              <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                Tier list colaborativo de docentes de la UC: dificultad real, política
                de plagio y consejos honestos antes de matricularte.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-end justify-between gap-4">
              <span className="text-[10px] text-zinc-600">
                Roadmap UC © 2026. Hecho por AlexOD.
              </span>

              <div className="flex flex-wrap items-center justify-end gap-1.5 max-w-xs">
                <button
                  onClick={() => {
                    setViewMode('landing');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Inicio
                </button>
                <button
                  onClick={() => goToDirectory()}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Directorio
                </button>
                <button
                  onClick={() => setIsCareersModalOpen(true)}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Carreras
                </button>
                <button
                  onClick={() => onSelectCourse('ing-sistemas', 'matematica-discreta-2')}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Roadmaps
                </button>
                {onOpenDocentes && (
                  <button
                    onClick={onOpenDocentes}
                    className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                  >
                    Cátedra
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(130,170,135,0.08),transparent_60%),#0d0f0d] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between min-h-[230px]">
            <div>
              <div className="text-sm font-medium text-white leading-snug">
                Explora más en
                <br />
                <span className="text-zinc-400 font-normal">Roadmap UC</span>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={() => setIsCareersModalOpen(true)}
                  title="Explorar Carreras"
                  className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => goToDirectory()}
                  title="Ver Directorio"
                  className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                </button>
                {onOpenExams && (
                  <button
                    onClick={onOpenExams}
                    title="Ver Exámenes"
                    className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mb-2">
                <Mail className="w-3 h-3" />
                <span>Sugiere un docente por correo</span>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setNewsletterSent(true);
                    setNewsletterEmail('');
                  }
                }}
                className="flex items-center rounded-full bg-white/[0.04] border border-white/[0.1] p-1 pl-3.5"
              >
                <input
                  type="text"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setNewsletterSent(false);
                  }}
                  placeholder={
                    newsletterSent
                      ? '¡Recibido! Lo agregaremos pronto'
                      : 'Nombre del docente o curso...'
                  }
                  className="flex-1 bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  aria-label="Enviar sugerencia"
                  className="w-7 h-7 rounded-full bg-white text-zinc-950 flex items-center justify-center hover:bg-zinc-200 transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
              <p className="text-[10px] text-zinc-600 mt-2">
                100% anónimo y moderado por la comunidad.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick Careers Directory Modal */}
      {isCareersModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0d0f0d] border border-white/[0.12] rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-zinc-100">
            <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-emerald-200/80">
                  Roadmaps Académicos
                </span>
                <h2 className="text-xl font-medium text-white">
                  Explorar Carreras UC
                </h2>
              </div>
              <button
                onClick={() => setIsCareersModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-3">
              {universityCareersData.map((career) => {
                const firstActiveCourse =
                  career.featured_courses.find((c) => c.hasActiveRoadmap) ||
                  career.featured_courses[0];
                return (
                  <button
                    key={career.id}
                    onClick={() => {
                      if (firstActiveCourse) {
                        onSelectCourse(career.id, firstActiveCourse.id);
                      }
                      setIsCareersModalOpen(false);
                    }}
                    className="w-full text-left p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] hover:border-emerald-200/25 transition-all flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-lg shrink-0">
                        {career.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white group-hover:text-emerald-100 truncate">
                          {career.name}
                        </div>
                        <div className="text-[11px] text-zinc-500 flex items-center gap-2">
                          <span>{career.faculty}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 text-emerald-200/80">
                            <CheckCircle2 className="w-3 h-3" /> {career.featured_courses.length}{' '}
                            cursos
                          </span>
                        </div>
                      </div>
                    </div>
                    <BookOpen className="w-4 h-4 text-zinc-500 group-hover:text-white shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
