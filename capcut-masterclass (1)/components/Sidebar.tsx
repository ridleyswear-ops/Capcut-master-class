import React from 'react';
import { LESSONS } from '../constants';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SidebarProps {
  currentLessonIndex: number;
  completedLessons: string[];
  onSelectLesson: (index: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentLessonIndex, 
  completedLessons, 
  onSelectLesson,
  isOpen,
  onClose
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed lg:static top-0 left-0 h-full w-72 bg-white border-r border-gray-100 shadow-xl lg:shadow-none z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">CapCut Guide</h1>
            <p className="text-xs text-brand-600 font-medium mt-1">DO ZERO AO PRIMEIRO VÍDEO</p>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 text-gray-500">
            <Icons.X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-85px)] p-4 space-y-2">
          {LESSONS.map((lesson, index) => {
            // Safe access to icons with fallback
            const iconName = lesson.icon as keyof typeof Icons;
            const IconComponent = (Icons[iconName] || Icons.Circle) as any;
            
            const isActive = index === currentLessonIndex;
            const isCompleted = completedLessons.includes(lesson.id);

            return (
              <button
                key={lesson.id}
                onClick={() => {
                  onSelectLesson(index);
                  if (window.innerWidth < 1024) onClose();
                }}
                className={`
                  w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors
                  ${isActive 
                    ? 'bg-brand-50 text-brand-900 ring-1 ring-brand-200' 
                    : 'hover:bg-gray-50 text-gray-600'}
                `}
              >
                <div className={`
                  p-2 rounded-md
                  ${isActive ? 'bg-brand-100 text-brand-600' : isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}
                `}>
                  {isCompleted && !isActive ? <Icons.Check size={16} /> : <IconComponent size={16} />}
                </div>
                <div className="flex-1">
                  <span className={`text-sm font-semibold block ${isActive ? 'text-brand-900' : 'text-gray-700'}`}>
                    {lesson.shortTitle}
                  </span>
                  {isActive && <span className="text-[10px] text-brand-500 font-medium">EM PROGRESSO</span>}
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
};