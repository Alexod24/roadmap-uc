'use client';

import React, { useState } from 'react';
import { Check, ChevronRight, Layers, Sparkles, BookOpen } from 'lucide-react';
import { CoursePreview } from '@/data/careers';

interface RoadmapSidebarProps {
  importanceFilter: string | null;
  onSelectImportance: (level: string | null) => void;
  onOpenExercises?: () => void;
  onSelectDocentes?: () => void;
  onSelectExamenes?: () => void;
  // Cycle selector additions
  allCycles?: string[];
  selectedCycle?: string;
  onSelectCycle?: (cycle: string) => void;
  coursesForSelectedCycle?: CoursePreview[];
  activeCourseId?: string;
  onSelectCourse?: (courseId: string) => void;
}

export const RoadmapSidebar: React.FC<RoadmapSidebarProps> = ({
  importanceFilter,
  onSelectImportance,
  onOpenExercises,
  onSelectDocentes,
  onSelectExamenes,
  allCycles = [
    'Ciclo I',
    'Ciclo II',
    'Ciclo III',
    'Ciclo IV',
    'Ciclo V',
    'Ciclo VI',
    'Ciclo VII',
    'Ciclo VIII',
    'Ciclo IX',
    'Ciclo X',
  ],
  selectedCycle = 'Ciclo IV',
  onSelectCycle,
  coursesForSelectedCycle = [],
  activeCourseId = 'matematica-discreta-2',
  onSelectCourse,
}) => {
  const [isCyclesCollapsed, setIsCyclesCollapsed] = useState(false);

  return (
    <aside className="w-full lg:w-64 flex flex-col gap-4 text-xs font-sans">
      {/* 1. ACADEMIC CYCLE SELECTOR (Ciclo I - Ciclo X) */}
      <div className="bg-[#0d0f0d] border border-white/[0.08] rounded-2xl p-4 text-zinc-200">
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5 font-medium text-white text-xs sm:text-sm">
            <Layers className="w-4 h-4 text-emerald-200" />
            <span>Malla Curricular</span>
          </div>
          <span className="text-[10px] bg-white/[0.05] text-zinc-300 border border-white/[0.09] font-medium px-2 py-0.5 rounded-full">
            10 Ciclos
          </span>
        </div>

        {/* Cycle Pills / Grid */}
        <div className="grid grid-cols-2 gap-1.5 mb-3">
          {allCycles.map((cycle) => {
            const isSelected = selectedCycle === cycle;
            return (
              <button
                key={cycle}
                onClick={() => onSelectCycle && onSelectCycle(cycle)}
                className={`py-1.5 px-2.5 rounded-xl text-[11px] font-medium transition-all text-left flex items-center justify-between cursor-pointer border ${isSelected
                    ? 'bg-white text-zinc-950 border-white'
                    : 'bg-white/[0.03] text-zinc-400 border-white/[0.07] hover:bg-white/[0.07] hover:text-white'
                  }`}
              >
                <span>{cycle}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-zinc-950"></span>}
              </button>
            );
          })}
        </div>

        {/* Courses in Selected Cycle */}
        <div className="pt-2.5 border-t border-white/[0.06]">
          <div className="flex items-center justify-between text-[11px] text-zinc-400 font-medium mb-2">
            <span>Cursos de {selectedCycle}:</span>
            <span className="text-zinc-500 text-[10px]">
              {coursesForSelectedCycle.length} materias
            </span>
          </div>

          <div className="space-y-1.5">
            {coursesForSelectedCycle.map((course) => {
              const isCurrent = course.id === activeCourseId;
              return (
                <button
                  key={course.id}
                  onClick={() => onSelectCourse && onSelectCourse(course.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${isCurrent
                      ? 'bg-emerald-200/10 border-emerald-200/30 text-white'
                      : 'bg-white/[0.02] border-white/[0.07] text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-medium text-[11px] line-clamp-1">{course.name}</span>
                    {course.hasActiveRoadmap ? (
                      <span className="shrink-0 text-[9px] bg-white/[0.08] text-emerald-200 border border-emerald-200/20 font-medium px-1.5 py-0.5 rounded-full">
                        Roadmap
                      </span>
                    ) : (
                      <span className="shrink-0 text-[9px] text-zinc-500">
                        {course.credits} cr
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500">
                    <span className="font-mono">{course.code}</span>
                    {isCurrent && (
                      <span className="text-emerald-200 font-medium flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Activo
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Cátedra de Docentes & Exámenes Pasados Quick Buttons */}
      <div className="flex flex-col gap-2">
        <button
          onClick={() => onSelectDocentes && onSelectDocentes()}
          className="w-full flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 text-zinc-950 font-medium py-2.5 px-3 rounded-full text-xs transition-colors cursor-pointer text-center"
        >
          <span>Ver Cátedra y Docentes</span>
        </button>

        <button
          onClick={() => onSelectExamenes && onSelectExamenes()}
          className="w-full flex items-center justify-center gap-2 bg-[#0d0f0d] hover:bg-white/[0.06] text-zinc-200 border border-white/[0.1] font-medium py-2.5 px-3 rounded-full text-xs transition-colors cursor-pointer text-center"
        >
          <span>Galería de Exámenes Pasados</span>
        </button>
      </div>

      {/* 3. Legend Box */}
      <div className="bg-[#0d0f0d] border border-white/[0.08] rounded-2xl p-4 text-zinc-200">
        <div className="text-[10px] font-medium text-zinc-500 mb-2.5 uppercase tracking-wider">
          Leyenda del Roadmap
        </div>
        <ul className="space-y-2.5">
          <li className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-emerald-200/20 text-emerald-200 border border-emerald-200/30 flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5" />
            </span>
            <span className="text-zinc-300">Recursos recomendados</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-white/[0.08] text-white border border-white/[0.15] flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5" />
            </span>
            <span className="text-zinc-300">Opciones de estudio</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-zinc-800 text-zinc-400 flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5" />
            </span>
            <span className="text-zinc-500">Orden flexible</span>
          </li>
        </ul>
      </div>

      {/* 4. Filter by importance pill buttons */}
      <div className="bg-[#0d0f0d] border border-white/[0.08] rounded-2xl p-4">
        <div className="text-[10px] uppercase font-medium text-zinc-500 mb-2.5 tracking-wider">
          Filtrar por Prioridad
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onSelectImportance(null)}
            className={`text-[11px] px-3 py-1 rounded-full font-medium transition-all border cursor-pointer ${importanceFilter === null
                ? 'bg-white text-zinc-950 border-white'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
              }`}
          >
            Todos
          </button>
          <button
            onClick={() => onSelectImportance(importanceFilter === 'Crítico' ? null : 'Crítico')}
            className={`text-[11px] px-3 py-1 rounded-full font-medium transition-all border cursor-pointer ${importanceFilter === 'Crítico'
                ? 'bg-rose-300/20 text-rose-200 border-rose-200/30'
                : 'bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white'
              }`}
          >
            Críticos
          </button>
        </div>
      </div>

      {/* 5. Practice Callout Card */}
      <div className="bg-[#0d0f0d] border border-white/[0.08] rounded-2xl p-4 text-zinc-300">
        <p className="text-xs leading-relaxed text-zinc-400 mb-3">
          ¡La práctica hace al maestro! Resuelve problemas para consolidar los temas.
        </p>
        <button
          onClick={() => onOpenExercises && onOpenExercises()}
          className="w-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 font-medium py-2 px-3 rounded-full text-xs transition-colors cursor-pointer text-center border border-white/[0.1]"
        >
          Ejercicios Prácticos
        </button>
      </div>
    </aside>
  );
};
