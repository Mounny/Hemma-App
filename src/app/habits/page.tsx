'use client';

import React, { useState, useEffect } from 'react';
import { useHabitStore } from '@/store/habitStore';
import { useDayStore } from '@/store/dayStore';

const RESTRICTED_KEYWORDS = ['walk', 'run', 'gym', 'workout', 'lift', 'exercise', 'cardio', 'km', 'climb', 'hit', 'training', 'sprint', 'jog'];

export default function HabitsPage() {
  const { habits, addHabit, toggleHabit, deleteHabit, loadFromStorage } = useHabitStore();
  const { getPhase } = useDayStore();
  const [inputText, setInputText] = useState('');
  const [mounted, setMounted] = useState(false);
  
  // Guardrail state
  const [showWarning, setShowWarning] = useState(false);
  const [blockedKeyword, setBlockedKeyword] = useState('');

  useEffect(() => {
    loadFromStorage();
    setMounted(true);
  }, [loadFromStorage]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text) return;

    // Guardrail Check
    const currentPhase = getPhase();
    if (currentPhase.number === 1) {
      const foundKeyword = RESTRICTED_KEYWORDS.find(keyword => 
        text.toLowerCase().includes(keyword.toLowerCase())
      );
      
      if (foundKeyword) {
        setBlockedKeyword(foundKeyword);
        setShowWarning(true);
        return;
      }
    }

    addHabit(text);
    setInputText('');
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col gap-8 max-w-2xl mx-auto py-4">
      {/* Header */}
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
          Personal Habits
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400 font-medium">
          Define your own gentle daily rituals for determination.
        </p>
      </div>

      {/* Input Area */}
      <div className="rounded-3xl bg-white/70 dark:bg-slate-800/40 backdrop-blur-xl border border-slate-200 dark:border-white/5 p-6 shadow-sm transition-all duration-500">
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Add a gentle habit (e.g., Drink herbal tea)..."
            className="flex-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-3.5 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 rounded-2xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
          >
            Add
          </button>
        </form>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        {habits.length === 0 ? (
          <div className="text-center py-12 px-6 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-400 dark:text-slate-500 font-medium italic">
              No habits added yet. Start your journey with a simple goal.
            </p>
          </div>
        ) : (
          habits.map((habit) => (
            <div
              key={habit.id}
              className={`group flex items-center justify-between p-5 rounded-2xl bg-white/70 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-md transition-all duration-300 animate-page-in ${
                habit.completed ? 'opacity-70' : ''
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-300 ${
                    habit.completed
                      ? 'bg-blue-500 border-blue-500 text-white animate-check-pop'
                      : 'border-slate-300 dark:border-slate-600 hover:border-blue-400'
                  }`}
                >
                  {habit.completed && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
                <span
                  className={`text-slate-700 dark:text-slate-200 font-semibold transition-all duration-300 ${
                    habit.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
                  }`}
                >
                  {habit.text}
                </span>
              </div>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                title="Delete Habit"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.75 1A2.75 2.75 0 0 0 6 3.75V4H5a2 2 0 0 0-2 2v.25C3 6.664 3.134 7 3.31 7.288l.681 9.07a2.5 2.5 0 0 0 2.493 2.392h6.533a2.5 2.5 0 0 0 2.493-2.392l.681-9.07c.176-.288.31-.624.31-1.038V6a2 2 0 0 0-2-2h-1v-.25A2.75 2.75 0 0 0 11.25 1h-2.5ZM7.5 4h5v-.25a1.25 1.25 0 1 0-2.5 0V4h-2.5V3.75ZM5 6v.25H15V6H5Zm2 1.5a.75.75 0 0 1 .75.75v7a.75.75 0 0 1-1.5 0v-7a.75.75 0 0 1 .75-.75Zm6 0a.75.75 0 0 1 .75.75v7a.75.75 0 0 1-1.5 0v-7a.75.75 0 0 1 .75-.75Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>

      {/* Doctor's Note Guardrail Modal */}
      {showWarning && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div 
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-md" 
            onClick={() => setShowWarning(false)}
          />
          
          <div className="relative w-full max-w-md bg-white dark:bg-[#111827] rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-2xl p-8 animate-modal-in overflow-hidden">
            {/* Clinical Brand Accent */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-amber-500" />
            
            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm11.378-3.917c-.89-.777-2.366-.777-3.255 0a.75.75 0 0 1-.988-1.117c1.435-1.27 3.793-1.27 5.228 0a.75.75 0 0 1-.985 1.117ZM12.75 12a.75.75 0 0 0-1.5 0v3a.75.75 0 0 0 1.5 0v-3Z" clipRule="evenodd" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Doctor's Note</h3>
              
              <div className="space-y-4 px-2">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  Your body is currently in the <span className="text-blue-600 dark:text-blue-400 font-bold">Inflammation Purge</span> phase (Phase 1).
                </p>
                
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/5">
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 italic">
                    "Please avoid intentional exercise like <span className="text-amber-600 dark:text-amber-500 font-bold font-mono">"{blockedKeyword}"</span> until Phase 2. Your metabolic capacity should be reserved for cellular repair and cleansing."
                  </p>
                </div>
                
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium tracking-wide uppercase">
                  Focus on static rest and healing
                </p>
              </div>
              
              <button
                onClick={() => setShowWarning(false)}
                className="mt-8 w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/10"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
