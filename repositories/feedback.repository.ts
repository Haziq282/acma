import { createClient } from "@/lib/supabase-server";
import type { Feedback, CreateFeedbackInput } from "@/types/feedback";

export const feedbackRepository = {
  async getAll(): Promise<Feedback[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("feedback")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data as Feedback[];
  },

  async getVisible(): Promise<Feedback[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("feedback")
      .select("*")
      .eq("is_visible", true)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data as Feedback[];
  },

  async create(input: CreateFeedbackInput): Promise<Feedback> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("feedback")
      .insert([{ ...input, is_visible: true }])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Feedback;
  },

  async hide(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from("feedback")
      .update({ is_visible: false })
      .eq("id", id);

    if (error) throw new Error(error.message);
  },

  async restore(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from("feedback")
      .update({ is_visible: true })
      .eq("id", id);

    if (error) throw new Error(error.message);
  },
};
