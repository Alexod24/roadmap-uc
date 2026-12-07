'use client';

import React, { useState } from 'react';
import { EvaluationMilestone } from '@/types/roadmap';
import {
  FileText,
  CheckSquare,
  GraduationCap,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Info,
  ArrowUpRight,
  UserCheck,
  Users,
  Image as ImageIcon
} from 'lucide-react';

interface RoadmapTopNavProps {
  careerName?: string;
  courseName?: string;
  cycleName?: string;
  milestones: EvaluationMilestone[];
  selectedMilestone: string | null;
  onSelectMilestone: (code: string | null) => void;
  onOpenMilestoneDrawer?: (milestone: EvaluationMilestone) => void;
  onOpenTutor?: () => void;
  onOpenExercises?: () => void;
  completedCount: number;
  totalCount: number;
  activeTab?: 'temario' | 'ejercicios' | 'tutor' | 'docentes' | 'examenes';
  onSelectTab?: (tab: 'temario' | 'ejercicios' | 'tutor' | 'docentes' | 'examenes') => void;
}

export const RoadmapTopNav: React.FC<RoadmapTopNavProps> = ({
  careerName,
  courseName,
  cycleName,
  milestones,
  selectedMilestone,
  onSelectMilestone,
  onOpenMilestoneDrawer,
  onOpenTutor,
  onOpenExercises,
  completedCount,
  totalCount,
  activeTab = 'temario',
  onSelectTab,
}) => {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);

  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="w-full bg-[#080908] border-b border-white/[0.06] text-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-5">
        {/* Main Title Header */}
        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            {careerName && (
              <span className="text-[11px] font-medium text-zinc-300 bg-white/[0.05] px-3 py-0.5 rounded-full border border-white/[0.1]">
                {careerName}
              </span>
            )}
            {cycleName && (
              <span className="text-[11px] font-medium text-emerald-200 bg-emerald-300/10 px-3 py-0.5 rounded-full border border-emerald-200/20">
                {cycleName}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-5xl font-medium text-white tracking-tight">
            {courseName || 'Matemática Discreta II'}
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-2xl">
            Guía paso a paso y ruta académica oficial para {courseName || 'Matemática Discreta II'} en 2026.
          </p>
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 pb-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] p-1">
            <button
              onClick={() => onSelectTab && onSelectTab('temario')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'temario'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Temario</span>
            </button>

            <button
              onClick={() => {
                if (onSelectTab) onSelectTab('ejercicios');
                if (onOpenExercises) onOpenExercises();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'ejercicios'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Ejercicios</span>
            </button>

            <button
              onClick={() => {
                if (onSelectTab) onSelectTab('tutor');
                if (onOpenTutor) onOpenTutor();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'tutor'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Tutor IA</span>
            </button>

            <button
              onClick={() => onSelectTab && onSelectTab('docentes')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'docentes'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Docentes</span>
            </button>

            <button
              onClick={() => onSelectTab && onSelectTab('examenes')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'examenes'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Exámenes Pasados</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2.5 text-xs text-zinc-400">
              <span>Progreso: <strong className="text-white font-medium">{completedCount}/{totalCount}</strong> ({percent}%)</span>
              <div className="w-20 bg-white/[0.06] h-1.5 rounded-full overflow-hidden border border-white/[0.08]">
                <div
                  className="bg-emerald-300 h-full transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => {
                alert('Modo personalizado activado: puedes filtrar hitos de evaluación específicos.');
              }}
              className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              ↑ Personalizar
            </button>
          </div>
        </div>

        {/* Minimalist Editorial Notification Banner */}
        <div className="bg-[radial-gradient(ellipse_at_left,rgba(130,170,135,0.12),transparent_60%),#0d0f0d] border border-white/[0.08] rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs text-zinc-300 mb-3">
          <div className="flex items-center gap-2.5">
            <UserCheck className="w-4 h-4 text-emerald-200 shrink-0" />
            <span>
              Guarda tu progreso automáticamente mientras avanzas por cada unidad del curso.
            </span>
          </div>

          <button
            onClick={() => {
              setIsSignedUp(true);
            }}
            className={`text-xs px-4 py-1.5 rounded-full font-medium transition-all cursor-pointer shrink-0 ${
              isSignedUp
                ? 'bg-emerald-300/20 text-emerald-200 border border-emerald-200/30'
                : 'bg-white hover:bg-zinc-200 text-zinc-950'
            }`}
          >
            {isSignedUp ? '✓ Sincronizado' : 'Activar guardado'}
          </button>
        </div>

        {/* Collapsible Accordion */}
        <div className="border border-white/[0.08] rounded-2xl overflow-hidden bg-[#0d0f0d]">
          <button
            onClick={() => setIsAccordionOpen(!isAccordionOpen)}
            className="w-full px-4 py-3 text-left flex items-center justify-between text-xs font-medium text-zinc-300 hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-200" />
              <span>¿A qué nos referimos con {courseName || 'este curso'}?</span>
            </div>
            {isAccordionOpen ? (
              <ChevronUp className="w-4 h-4 text-zinc-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-zinc-500" />
            )}
          </button>

          {isAccordionOpen && (
            <div className="px-4 pb-4 pt-2 text-xs text-zinc-400 space-y-2 border-t border-white/[0.06] bg-[#0a0c0a]">
              <p>
                <strong className="text-white font-medium">{courseName || 'Esta asignatura'}</strong> en la Universidad Continental forma parte fundamental del plan de estudios de <strong className="text-emerald-200 font-medium">{careerName || 'Ingeniería de Sistemas e Informática'}</strong> ({cycleName || 'Ciclo Académico'}).
              </p>
              <p>
                El temario oficial se estructura en unidades de aprendizaje secuenciales, cubriendo desde los fundamentos esenciales y conceptos de primer principio hasta casos de aplicación real evaluados en los consolidados y exámenes semestrales.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {milestones.map((m) => {
                  const isSelected = selectedMilestone === m.code;
                  return (
                    <button
                      key={m.code}
                      onClick={() => onSelectMilestone(isSelected ? null : m.code)}
                      className={`text-[11px] px-3 py-1 rounded-full font-medium transition-all border cursor-pointer ${
                        isSelected
                          ? 'bg-white text-zinc-950 border-white'
                          : 'bg-white/[0.04] text-zinc-300 border-white/[0.09] hover:bg-white/[0.08]'
                      }`}
                    >
                      Hito {m.code} ({m.weight_percentage}%)
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
