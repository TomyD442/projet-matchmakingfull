import { supabase } from "../config/supabaseClient";
import { NotFound } from "../utils/ApiError";

export async function create(payload: any) {
  const { data, error } = await supabase
    .from("salons")
    .insert(payload)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}

export async function getById(id: string) {
  const { data, error } = await supabase
    .from("salons")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data) throw NotFound("Salon introuvable");
  return data;
}

export async function update(id: string, payload: any) {
  const { data, error } = await supabase
    .from("salons")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();
  if (error || !data) throw NotFound("Salon introuvable");
  return data;
}

export async function remove(id: string) {
  const { error } = await supabase.from("salons").delete().eq("id", id);
  if (error) throw error;
  return true;
}
