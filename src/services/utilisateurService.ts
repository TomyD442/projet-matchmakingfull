import { supabase } from '../config/supabaseClient';
import { signJWT } from '../config/jwt';
import * as argon2 from 'argon2';
import { Conflict, NotFound, BadRequest } from '../utils/ApiError';

export async function register(data: any) {
  const { email, password, ...rest } = data;
  const { data: exists } = await supabase.from('utilisateurs').select('id').eq('email', email).maybeSingle();
  if (exists) throw Conflict('Email déjà utilisé');

  const password_hash = await argon2.hash(password);
  const insertPayload = { email, password_hash, ...rest };
  const { data: user, error } = await supabase.from('utilisateurs').insert(insertPayload).select('id,email,prenom,nom,created_at').single();
  if (error) throw error;
  const token = signJWT({ sub: user.id, email: user.email });
  return { user, token };
}

export async function login({ email, password }: any) {
  const { data: user, error } = await supabase.from('utilisateurs').select('id,email,password_hash').eq('email', email).single();
  if (error || !user) throw NotFound('Utilisateur introuvable');
  const ok = await argon2.verify(user.password_hash, password);
  if (!ok) throw BadRequest('Identifiants invalides');
  const token = signJWT({ sub: user.id, email: user.email });
  const { password_hash, ...safe } = user;
  return { user: safe, token };
}

export async function getById(id: string) {
  const { data, error } = await supabase.from('utilisateurs').select('id,email,prenom,nom,created_at').eq('id', id).single();
  if (error || !data) throw NotFound('Utilisateur introuvable');
  return data;
}

export async function update(id: string, payload: any) {
  if (payload.password) {
    payload.password_hash = await argon2.hash(payload.password);
    delete payload.password;
  }
  const { data, error } = await supabase.from('utilisateurs').update(payload).eq('id', id).select('id,email,prenom,nom,created_at').single();
  if (error || !data) throw NotFound('Utilisateur introuvable');
  return data;
}

export async function remove(id: string) {
  const { error } = await supabase.from('utilisateurs').delete().eq('id', id);
  if (error) throw error;
  return true;
}
