import { supabase } from "../config/supabaseClient";
import { NotFound } from "../utils/ApiError";

export async function create(payload: any) {
  const { data, error } = await supabase
    .from("abonnements")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function getById(id: string) {
  const { data, error } = await supabase
    .from("abonnements")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data) throw NotFound("Abonnement introuvable");
  return data;
}

export async function update(id: string, payload: any) {
  const { data, error } = await supabase
    .from("abonnements")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();
  if (error || !data) throw NotFound("Abonnement introuvable");
  return data;
}

export async function remove(id: string) {
  const { error } = await supabase.from("abonnements").delete().eq("id", id);
  if (error) throw error;
  return true;
}
