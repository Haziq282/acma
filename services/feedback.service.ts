import { feedbackRepository } from "@/repositories/feedback.repository";
import type { Feedback, CreateFeedbackInput } from "@/types/feedback";

function validate(input: CreateFeedbackInput): string | null {
  if (!input.name.trim()) return "Name is required.";
  if (!input.message.trim()) return "Message is required.";
  if (input.message.trim().length < 10) return "Message must be at least 10 characters.";
  if (input.rating < 1 || input.rating > 5) return "Rating must be between 1 and 5.";
  return null;
}

export const feedbackService = {
  async getPublicFeedback(): Promise<Feedback[]> {
    return feedbackRepository.getVisible();
  },

  async getAllFeedback(): Promise<Feedback[]> {
    return feedbackRepository.getAll();
  },

  async submitFeedback(input: CreateFeedbackInput): Promise<{ ok: boolean; error?: string }> {
    const validationError = validate(input);
    if (validationError) return { ok: false, error: validationError };

    try {
      await feedbackRepository.create(input);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Failed to submit feedback." };
    }
  },

  async hideFeedback(id: string): Promise<void> {
    return feedbackRepository.hide(id);
  },

  async restoreFeedback(id: string): Promise<void> {
    return feedbackRepository.restore(id);
  },
};
