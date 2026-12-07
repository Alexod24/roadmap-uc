'use client';

import React from 'react';
import { AcademicUnit, RoadmapNode } from '@/types/roadmap';
import { Check, Sparkles, HelpCircle, Layers, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';

interface DynamicCourseRoadmapCanvasProps {
  units: AcademicUnit[];
  completedNodeIds: Set<string>;
  onToggleComplete: (id: string) => void;
  onSelectNode: (node: RoadmapNode) => void;
  onOpenExercises?: () => void;
  onOpenTutor?: () => void;
  filterImportance: string | null;
  courseName: string;
  courseCode: string;
  cycleName: string;
  credits: number;
}

export const DynamicCourseRoadmapCanvas: React.FC<DynamicCourseRoadmapCanvasProps> = ({
  units,
  completedNodeIds,
  onToggleComplete,
  onSelectNode,
  onOpenExercises,
  onOpenTutor,
  filterImportance,
  courseName,
  courseCode,
  cycleName,
  credits,
}) => {
  return (
    <div className="relative w-full py-8 px-4 sm:px-8 bg-[#0d0f0d] text-zinc-100 flex flex-col gap-10">
      {/* Course Banner Info */}
      <div className="bg-[radial-gradient(ellipse_at_top_left,rgba(130,170,135,0.14),transparent_60%),#111411] border border-white/[0.08] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-medium text-emerald-200 bg-emerald-300/10 px-2.5 py-0.5 rounded-full border border-emerald-200/20">
              {cycleName}
            </span>
            <span className="text-[11px] font-mono text-zinc-400 bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 rounded-full">
              {courseCode}
            </span>
            <span className="text-[11px] text-zinc-400">
              {credits} Créditos Oficiales
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
            {courseName}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Ruta paso a paso: Haz clic en cada nodo temático para abrir el temario profundo, preguntas clave de examen y recursos.
          </p>
        </div>

        <button
          onClick={() => onOpenTutor && onOpenTutor()}
          className="shrink-0 flex items-center gap-2 bg-white hover:bg-zinc-200 text-zinc-950 font-medium px-4 py-2 rounded-full text-xs transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-zinc-950" />
          <span>Consultar Tutor IA</span>
        </button>
      </div>

      {/* Sequential Unit Stages */}
      <div className="flex flex-col gap-10 max-w-4xl mx-auto w-full relative">
        {units.map((unit, uIdx) => {
          // Filter nodes if filterImportance is active
          const visibleNodes = unit.nodes.filter((node) => {
            if (!filterImportance) return true;
            return node.importance === filterImportance;
          });

          if (visibleNodes.length === 0 && filterImportance) return null;

          return (
            <div key={unit.id} className="relative flex flex-col gap-4">
              {/* Connector line between units */}
              {uIdx > 0 && (
                <div className="flex justify-center -mt-6 -mb-2">
                  <div className="w-px h-8 border-dashed border-l border-emerald-200/30"></div>
                </div>
              )}

              {/* Stage Container */}
              <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 items-start">
                {/* Stage Header Box (Editorial Sage Glow) */}
                <div className="bg-[radial-gradient(ellipse_at_center,rgba(130,170,135,0.18)_0%,rgba(17,20,17,0.95)_80%)] text-white px-4 py-4 rounded-2xl border border-emerald-200/20 text-center text-sm sm:text-base transition-transform hover:-translate-y-0.5 cursor-default">
                  <div className="text-[10px] uppercase tracking-wider text-emerald-200/80 font-medium mb-1">
                    Hito {unit.unit_number}
                  </div>
                  <div className="leading-snug font-medium">{unit.title}</div>
                </div>

                {/* Subtopic Cards Stack */}
                <div className="flex flex-col gap-3">
                  {visibleNodes.map((node) => {
                    const isDone = completedNodeIds.has(node.id);
                    const isOptional = node.isOptional;

                    return (
                      <div
                        key={node.id}
                        onClick={() => onSelectNode(node)}
                        className="relative group cursor-pointer transition-all duration-150 select-none"
                      >
                        {/* Optional badge */}
                        {isOptional && (
                          <span className="absolute -top-2.5 right-3 z-20 bg-[#101c14] text-emerald-200 text-[10px] font-medium px-2.5 py-0.5 rounded-full border border-emerald-200/25 pointer-events-none">
                            Opcional
                          </span>
                        )}

                        {/* Critical Exam Badge */}
                        {node.importance === 'Crítico' && (
                          <span className="absolute -top-2.5 left-3 z-20 bg-[#1d1114] text-rose-200 text-[10px] font-medium px-2.5 py-0.5 rounded-full border border-rose-200/25 pointer-events-none">
                            Fijo en Exámenes
                          </span>
                        )}

                        {/* Card Body */}
                        <div
                          className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border transition-all hover:-translate-y-0.5 ${
                            isDone
                              ? 'bg-emerald-300/10 border-emerald-200/30 text-white'
                              : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] hover:border-emerald-200/25 text-zinc-100'
                          }`}
                        >
                          <div className="flex flex-col min-w-0">
                            <span
                              className={`text-xs sm:text-[13px] font-medium leading-snug ${
                                isDone ? 'line-through text-zinc-400' : 'text-white group-hover:text-emerald-100'
                              }`}
                            >
                              {node.title}
                            </span>
                            <span className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                              {node.first_principles}
                            </span>
                          </div>

                          {/* Interactive Checkmark Button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleComplete(node.id);
                            }}
                            title={isDone ? 'Marcar incompleto' : 'Marcar completado'}
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors cursor-pointer ${
                              isDone
                                ? 'bg-emerald-300 text-zinc-950 border-emerald-300'
                                : 'bg-white/[0.05] text-zinc-400 border-white/[0.15] hover:border-white/40'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {/* Practice Exercises Callout */}
        <div className="w-full bg-[#111411] border border-white/[0.08] rounded-2xl p-5 text-center mt-4">
          <p className="text-xs text-zinc-400 leading-snug mb-3.5">
            ¡Has cubierto los temas de {courseName}! Pon a prueba tus habilidades resolviendo problemas tipo examen con el Tutor IA.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenExercises && onOpenExercises()}
              className="bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 font-medium text-xs py-2 px-4 rounded-full border border-white/[0.1] transition-colors cursor-pointer"
            >
              Ver Banco de Ejercicios
            </button>
            <button
              type="button"
              onClick={() => onOpenTutor && onOpenTutor()}
              className="bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs py-2 px-4 rounded-full transition-colors cursor-pointer"
            >
              Preguntar al Tutor IA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
