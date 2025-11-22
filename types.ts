export enum ContactIntent {
  CONSULTATION = "General Inquiry / Consultation Request",
  REGISTRATION = "Course Registration"
}

export enum CourseType {
  AI_AUTOMATION = "AI Automation",
  DATA_ANALYSIS = "Data Analysis",
  DATA_SCIENCE = "Data Science",
  COMPUTER_OPERATION = "Computer Operation",
  FULL_STACK = "Full Stack Development",
  OTHER = "Other"
}

export enum ExperienceLevel {
  BEGINNER = "Beginner",
  INTERMEDIATE = "Intermediate",
  NONE = "None"
}

export enum SchedulingOption {
  WEEKDAY_EVENINGS = "Weekday Evenings",
  WEEKEND_ONLY = "Weekend Only",
  NEXT_COHORT = "Next Available Cohort",
  DISCUSS = "Discuss with Consultant"
}

export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  intent: ContactIntent | "";
  course: CourseType | "";
  experience: ExperienceLevel | "";
  scheduling: SchedulingOption | "";
  agreedToTerms: boolean;
}

export interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  intent?: string;
  course?: string;
  experience?: string;
  scheduling?: string;
  agreedToTerms?: string;
}