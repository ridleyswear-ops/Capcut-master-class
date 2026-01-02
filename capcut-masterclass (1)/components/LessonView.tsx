import React from 'react';
import { motion } from 'framer-motion';
import { Section, Quiz } from '../types';
import { QuizView } from './QuizView';
import * as Icons from 'lucide-react';

interface LessonViewProps {
  sections: Section[];
  lessonId: string;
  quiz?: Quiz;
  isQuizCompleted: boolean;
  onQuizComplete: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ 
  sections, 
  lessonId, 
  quiz,
  isQuizCompleted,
  onQuizComplete
}) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const renderSection = (section: Section, index: number) => {
    switch (section.type) {
      case 'heading':
        return (
          <h2 key={index} className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
            {section.content}
          </h2>
        );
      case 'subheading':
        return (
          <h3 key={index} className="text-xl md:text-2xl font-bold text-gray-800 mt-8 mb-4">
            {section.content}
          </h3>
        );
      case 'paragraph':
        return (
          <p key={index} className="text-lg text-gray-600 mb-6 leading-relaxed">
            {section.content}
          </p>
        );
      case 'list':
        return (
          <ul key={index} className="space-y-3 mb-6">
            {(section.content as string[]).map((li, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 bg-brand-500 rounded-full flex-shrink-0" />
                <span className="text-lg">{li}</span>
              </li>
            ))}
          </ul>
        );
      case 'ordered_list':
        return (
          <ol key={index} className="space-y-4 mb-8">
            {(section.content as string[]).map((li, i) => (
              <li key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <span className="flex items-center justify-center w-8 h-8 bg-brand-100 text-brand-600 font-bold rounded-full flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-lg text-gray-700 mt-0.5">{li}</span>
              </li>
            ))}
          </ol>
        );
      case 'warning':
        return (
          <div key={index} className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl mb-6">
            <div className="flex items-center gap-2 text-red-700 font-bold mb-2">
              <Icons.AlertTriangle size={20} />
              {section.title || 'Atenção'}
            </div>
            {Array.isArray(section.content) ? (
               <ul className="list-disc pl-5 space-y-1 text-red-800">
                 {section.content.map((c, i) => <li key={i}>{c}</li>)}
               </ul>
            ) : (
              <p className="text-red-800">{section.content}</p>
            )}
          </div>
        );
      case 'tip':
        return (
          <div key={index} className="bg-blue-50 border border-blue-100 p-6 rounded-xl mb-6 shadow-sm">
            <div className="flex items-center gap-2 text-blue-700 font-bold mb-2">
              <Icons.Lightbulb size={20} />
              {section.title || 'Dica Pro'}
            </div>
            <p className="text-blue-900">{section.content}</p>
          </div>
        );
      case 'gold_rule':
        return (
          <div key={index} className="bg-brand-50 border-2 border-brand-200 p-8 rounded-2xl mb-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Icons.Crown size={100} className="text-brand-600" />
            </div>
            <h4 className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-3">
              {section.title || 'Regra de Ouro'}
            </h4>
            <p className="text-2xl md:text-3xl font-black text-gray-900 leading-tight">
              {section.content}
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      key={lessonId}
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-3xl mx-auto pb-24"
    >
      {sections.map((section, idx) => (
        <motion.div key={idx} variants={item}>
          {renderSection(section, idx)}
        </motion.div>
      ))}

      {quiz && (
        <motion.div variants={item}>
          <QuizView 
            quiz={quiz} 
            isCompleted={isQuizCompleted} 
            onComplete={onQuizComplete}
          />
        </motion.div>
      )}
    </motion.div>
  );
};