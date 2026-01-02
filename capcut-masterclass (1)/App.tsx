import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { LessonView } from './components/LessonView';
import { Button } from './components/ui/Button';
import { LESSONS } from './constants';
import * as Icons from 'lucide-react';
import { AppState } from './types';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('capcut_masterclass_state');
      // Validate structure basics
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed === 'object' && parsed !== null) {
           // Ensure updated structure compatibility
           return {
             currentLessonIndex: parsed.currentLessonIndex || 0,
             completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
             completedQuizzes: Array.isArray(parsed.completedQuizzes) ? parsed.completedQuizzes : []
           };
        }
      }
    } catch (e) {
      console.error('Failed to load state:', e);
    }
    return { currentLessonIndex: 0, completedLessons: [], completedQuizzes: [] };
  });

  useEffect(() => {
    try {
      localStorage.setItem('capcut_masterclass_state', JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }, [state]);

  // Safety check for bounds
  const safeIndex = Math.min(Math.max(0, state.currentLessonIndex), LESSONS.length - 1);
  const currentLesson = LESSONS[safeIndex];

  if (!currentLesson) return <div className="p-8">Carregando aula...</div>;

  const isLastLesson = safeIndex === LESSONS.length - 1;
  const isFirstLesson = safeIndex === 0;
  
  // Quiz Logic
  const hasQuiz = !!currentLesson.quiz;
  const isQuizPassed = state.completedQuizzes.includes(currentLesson.id);
  
  // Can proceed if no quiz, or if quiz is passed
  const canProceed = !hasQuiz || isQuizPassed;

  const handleQuizComplete = () => {
    setState(prev => {
      if (prev.completedQuizzes.includes(currentLesson.id)) return prev;
      return {
        ...prev,
        completedQuizzes: [...prev.completedQuizzes, currentLesson.id]
      };
    });
  };

  const handleLessonComplete = () => {
    if (!canProceed) {
      // Optional: Add a shake animation or alert if needed, 
      // but UI buttons will be visually distinct
      return;
    }

    setState(prev => {
      const newCompleted = prev.completedLessons.includes(currentLesson.id) 
        ? prev.completedLessons 
        : [...prev.completedLessons, currentLesson.id];
      
      const nextIndex = Math.min(prev.currentLessonIndex + 1, LESSONS.length - 1);
      
      return {
        ...prev,
        completedLessons: newCompleted,
        currentLessonIndex: nextIndex
      };
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevLesson = () => {
    setState(prev => ({
      ...prev,
      currentLessonIndex: Math.max(prev.currentLessonIndex - 1, 0)
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLesson = (index: number) => {
    setState(prev => ({ ...prev, currentLessonIndex: index }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate progress
  const progress = Math.round(((safeIndex + 1) / LESSONS.length) * 100);

  return (
    <div className="flex h-screen bg-white">
      <Sidebar 
        currentLessonIndex={safeIndex}
        completedLessons={state.completedLessons}
        onSelectLesson={handleSelectLesson}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Top Header Mobile */}
        <div className="lg:hidden p-4 border-b border-gray-100 flex items-center justify-between bg-white z-20">
          <button onClick={() => setIsSidebarOpen(true)} className="text-gray-600">
            <Icons.Menu size={24} />
          </button>
          <span className="font-bold text-gray-800">Aula {safeIndex + 1}/{LESSONS.length}</span>
          <div className="w-8" /> {/* Spacer */}
        </div>

        {/* Progress Bar (Desktop) */}
        <div className="h-1 bg-gray-100 w-full hidden lg:block">
          <div 
            className="h-full bg-brand-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto bg-white p-6 md:p-12 scroll-smooth">
          <div className="max-w-3xl mx-auto mb-8 flex items-center gap-4 text-brand-600">
             <span className="font-mono text-sm tracking-wider uppercase bg-brand-50 px-3 py-1 rounded-full font-bold">
               Capítulo {safeIndex + 1}
             </span>
             <h1 className="text-xl font-bold text-gray-400 hidden md:block">
               {currentLesson.title}
             </h1>
          </div>

          <LessonView 
            sections={currentLesson.sections} 
            lessonId={currentLesson.id}
            quiz={currentLesson.quiz}
            isQuizCompleted={isQuizPassed}
            onQuizComplete={handleQuizComplete}
          />
        </div>

        {/* Sticky Footer Controls */}
        <div className="p-4 md:p-6 bg-white border-t border-gray-100 z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            <Button 
              variant="outline" 
              onClick={handlePrevLesson}
              disabled={isFirstLesson}
              className={isFirstLesson ? 'opacity-0 pointer-events-none' : ''}
            >
              <Icons.ArrowLeft size={20} />
              <span className="hidden md:inline">Anterior</span>
            </Button>

            <span className="text-sm font-medium text-gray-400 hidden md:block">
              {progress}% Completado
            </span>

            <div className="relative group">
              <Button 
                variant={isLastLesson ? 'secondary' : 'primary'}
                onClick={handleLessonComplete}
                disabled={!canProceed}
                className={`
                  transition-all duration-300
                  ${!canProceed ? 'opacity-50 grayscale cursor-not-allowed' : isLastLesson ? 'bg-green-600 hover:bg-green-700' : ''}
                `}
              >
                <span className="md:hidden">Próximo</span>
                <span className="hidden md:inline">
                  {isLastLesson ? 'Concluir Curso' : 'Próximo Capítulo'}
                </span>
                {isLastLesson ? <Icons.CheckCircle size={20} /> : <Icons.ArrowRight size={20} />}
              </Button>
              
              {!canProceed && (
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-gray-800 text-white text-xs p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                  Complete o Quiz acima para desbloquear.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;