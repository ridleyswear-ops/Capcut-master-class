import React, { useState, useEffect } from 'react';
import { Quiz } from '../types';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Button } from './ui/Button';

interface QuizViewProps {
  quiz: Quiz;
  isCompleted: boolean;
  onComplete: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ quiz, isCompleted, onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(isCompleted);
  const [isCorrect, setIsCorrect] = useState(isCompleted);

  // Reset state when quiz changes
  useEffect(() => {
    if (!isCompleted) {
      setSelectedOption(null);
      setIsSubmitted(false);
      setIsCorrect(false);
    } else {
      setSelectedOption(quiz.correctOptionId);
      setIsSubmitted(true);
      setIsCorrect(true);
    }
  }, [quiz, isCompleted]);

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const correct = selectedOption === quiz.correctOptionId;
    setIsSubmitted(true);
    setIsCorrect(correct);

    if (correct) {
      onComplete();
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsCorrect(false);
  };

  return (
    <div className="mt-12 border-t-2 border-dashed border-gray-200 pt-8">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-brand-50 p-6 border-b border-brand-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-brand-100 rounded-lg text-brand-600">
              <Icons.HelpCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Quiz Rápido</h3>
          </div>
          <p className="text-gray-700 font-medium text-lg leading-relaxed">
            {quiz.question}
          </p>
        </div>

        <div className="p-6 space-y-3">
          {quiz.options.map((option) => {
            let itemStyle = "border-gray-200 hover:border-brand-300 hover:bg-gray-50";
            let icon = <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;

            if (isSubmitted) {
              if (option.id === quiz.correctOptionId) {
                // This is the correct answer
                itemStyle = "bg-green-50 border-green-500 text-green-900";
                icon = <Icons.CheckCircle className="text-green-600" size={20} />;
              } else if (option.id === selectedOption && selectedOption !== quiz.correctOptionId) {
                // This is the wrong answer selected by user
                itemStyle = "bg-red-50 border-red-300 text-red-900 opacity-70";
                icon = <Icons.XCircle className="text-red-500" size={20} />;
              } else {
                // Other unselected options
                itemStyle = "border-gray-100 opacity-50";
              }
            } else if (selectedOption === option.id) {
              itemStyle = "border-brand-500 bg-brand-50 text-brand-900 shadow-sm";
              icon = <div className="w-5 h-5 rounded-full border-[5px] border-brand-500" />;
            }

            return (
              <button
                key={option.id}
                onClick={() => !isSubmitted && setSelectedOption(option.id)}
                disabled={isSubmitted}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${itemStyle}`}
              >
                <div className="flex-shrink-0">{icon}</div>
                <span className="font-medium">{option.text}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100">
          {!isSubmitted ? (
            <Button 
              fullWidth 
              onClick={handleSubmit} 
              disabled={!selectedOption}
              className={!selectedOption ? 'opacity-50 cursor-not-allowed' : ''}
            >
              Verificar Resposta
            </Button>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              {isCorrect ? (
                <div className="space-y-4">
                  <div className="flex flex-col items-center gap-2 text-green-600 font-bold text-lg">
                    <Icons.PartyPopper size={32} />
                    <span>{quiz.successMessage}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Você pode avançar para a próxima aula.
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                   <div className="flex flex-col items-center gap-2 text-red-600 font-bold">
                    <Icons.AlertCircle size={32} />
                    <span>Ops! Tente novamente.</span>
                  </div>
                  <Button variant="secondary" onClick={handleRetry} fullWidth>
                    Tentar Novamente
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};