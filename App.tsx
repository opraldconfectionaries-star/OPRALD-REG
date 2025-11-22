import React, { useState } from 'react';
import { ContactForm } from './components/ContactForm';
import { SuccessMessage } from './components/SuccessMessage';
import { GraduationCap } from 'lucide-react';

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-brand-500 p-1.5 rounded-lg">
               <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Oprald EduTech<span className="text-brand-500">.</span>
            </span>
          </div>
          {!isSubmitted && (
             <div className="hidden sm:block text-sm font-medium text-slate-500">
                Fall 2025 Admissions
             </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">
          
          {!isSubmitted ? (
            <div className="space-y-8">
              <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                  Unlock Your Potential with Oprald EduTech Consult
                </h1>
                <p className="text-lg text-slate-600 max-w-xl mx-auto">
                  Join our expert-led courses in technology and data science. Fill out the form below to start your journey.
                </p>
              </div>
              <ContactForm onSuccess={() => setIsSubmitted(true)} />
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
              <SuccessMessage onReset={() => setIsSubmitted(false)} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-3xl mx-auto px-4 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Oprald EduTech Consult. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-brand-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;