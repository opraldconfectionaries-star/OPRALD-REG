import { FormData } from "../types";

/**
 * Sends form data to the specified email address using FormSubmit.co.
 * This allows the static application to send emails without a dedicated backend server.
 */
export const submitForm = async (data: FormData): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch("https://formsubmit.co/ajax/opraldedutechconsult@gmail.com", {
      method: "POST",
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        ...data,
        _subject: `New Inquiry: ${data.fullName} - Oprald EduTech`,
        _template: "table",
        _captcha: "false" // Optional: Disabling captcha for smoother flow; enable if spam occurs.
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to submit form.");
    }

    return {
      success: true,
      message: "Form submitted successfully via email."
    };
  } catch (error) {
    console.error("Form submission error:", error);
    throw error;
  }
};