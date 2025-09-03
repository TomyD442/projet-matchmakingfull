import { supabase } from "../config/supabaseClient";
import { NotFound } from "../utils/ApiError";

export async function create(payload: any) {
  const { data, error } = await supabase
    .from("paiements")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function getById(id: string) {
  const { data, error } = await supabase
    .from("paiements")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data) throw NotFound("Paiement introuvable");
  return data;
}

export async function update(id: string, payload: any) {
  const { data, error } = await supabase
    .from("paiements")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();
  if (error || !data) throw NotFound("Paiement introuvable");
  return data;
}

export async function remove(id: string) {
  const { error } = await supabase.from("paiements").delete().eq("id", id);
  if (error) throw error;
  return true;
}
