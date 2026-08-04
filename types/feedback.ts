export interface Feedback {
  id: string;
  name: string;
  message: string;
  rating: number;
  is_visible: boolean;
  created_at: string;
}

export interface CreateFeedbackInput {
  name: string;
  message: string;
  rating: number;
}
