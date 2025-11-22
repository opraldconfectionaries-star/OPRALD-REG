import React from 'react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

interface SuccessMessageProps {
  onReset: () => void;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({ onReset }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 animate-in zoom-in-95 duration-500">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
        <CheckCircle2 className="w-10 h-10 text-green-600" />
      </div>
      <h2 className="text-3xl font-bold text-slate-900 mb-4">Thank You!</h2>
      <p className="text-lg text-slate-600 max-w-md mb-8 leading-relaxed">
        Your registration details have been received successfully. We have sent a confirmation email to you and a consultant will be in touch shortly.
      </p>
      <button
        onClick={onReset}
        className="inline-flex items-center text-brand-600 font-medium hover:text-brand-700 hover:underline transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Form
      </button>
    </div>
  );
};