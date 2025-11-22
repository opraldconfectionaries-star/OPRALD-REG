import React, { useState } from 'react';
import { FormData, FormErrors, ContactIntent, CourseType, ExperienceLevel, SchedulingOption } from '../types';
import { INTENT_OPTIONS, COURSE_OPTIONS, EXPERIENCE_OPTIONS, SCHEDULING_OPTIONS } from '../constants';
import { Input, Select, RadioGroup, Checkbox } from './ui/FormElements';
import { submitForm } from '../services/api';
import { Loader2, Send } from 'lucide-react';

interface ContactFormProps {
  onSuccess: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    intent: '' as any,
    course: '' as any,
    experience: '' as any,
    scheduling: '' as any,
    agreedToTerms: false
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
      isValid = false;
    } else if (formData.fullName.trim().length < 2) {
        newErrors.fullName = "Name must be at least 2 characters";
        isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number (min 10 digits)";
      isValid = false;
    }

    if (!formData.intent) {
      newErrors.intent = "Please select the purpose of your contact";
      isValid = false;
    }

    if (!formData.course) {
      newErrors.course = "Please select a course";
      isValid = false;
    }

    if (!formData.experience) {
      newErrors.experience = "Please select your experience level";
      isValid = false;
    }

    if (!formData.scheduling) {
      newErrors.scheduling = "Please select a scheduling preference";
      isValid = false;
    }

    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms = "You must agree to the Terms & Conditions";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      try {
        await submitForm(formData);
        onSuccess();
      } catch (error) {
        console.error("Submission failed", error);
        alert("Something went wrong. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
        // Scroll to top of form or first error could be enhanced here
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for field when modified
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-700">
      
      {/* Section 1: Contact */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
          <span className="bg-brand-100 text-brand-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
          Contact Information
        </h3>
        <div className="grid grid-cols-1 gap-6">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            error={errors.fullName}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Email Address"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={errors.email}
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              error={errors.phone}
            />
          </div>
        </div>
      </div>

      {/* Section 2: Intent & Course */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
          <span className="bg-brand-100 text-brand-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
          Interest & Goals
        </h3>
        <div className="space-y-6">
          <Select
            label="Purpose of Contact"
            options={INTENT_OPTIONS}
            value={formData.intent}
            onChange={(e) => handleChange('intent', e.target.value)}
            error={errors.intent}
            placeholder="How can we help you?"
          />
          
          <Select
            label="Course Selection"
            options={COURSE_OPTIONS}
            value={formData.course}
            onChange={(e) => handleChange('course', e.target.value)}
            error={errors.course}
            placeholder="Which course are you interested in?"
          />
        </div>
      </div>

      {/* Section 3: Logistics */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
          <span className="bg-brand-100 text-brand-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
          Logistics & Background
        </h3>
        <div className="space-y-8">
          <RadioGroup
            label="Previous Experience"
            name="experience"
            options={EXPERIENCE_OPTIONS}
            value={formData.experience}
            onChange={(val) => handleChange('experience', val)}
            error={errors.experience}
          />
          
          <RadioGroup
            label="Preferred Schedule"
            name="scheduling"
            options={SCHEDULING_OPTIONS}
            value={formData.scheduling}
            onChange={(val) => handleChange('scheduling', val)}
            error={errors.scheduling}
          />
        </div>
      </div>

      {/* Section 4: Trust & Submit */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <Checkbox
          label={
            <span className="text-slate-600">
              I agree to the <a href="#" className="text-brand-600 hover:underline">Terms & Conditions</a> and <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
            </span>
          }
          checked={formData.agreedToTerms}
          onChange={(checked) => handleChange('agreedToTerms', checked)}
          error={errors.agreedToTerms}
        />
      </div>

      <div className="sticky bottom-4 z-10">
        <div className="absolute inset-0 bg-white/80 backdrop-blur-md -z-10 rounded-2xl shadow-lg sm:hidden"></div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-4 px-8 rounded-xl shadow-lg shadow-brand-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <Send className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};