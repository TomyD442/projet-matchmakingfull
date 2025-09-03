import { haversineKm } from '../utils/haversine';
import { supabase } from '../config/supabaseClient';

type Profil = {
  age: number;
  age_min_recherche?: number;
  age_max_recherche?: number;
  religion?: string;
  religion_strict?: boolean;
  type_lien_recherche: 'Fusionnel' | 'Stable' | 'Libre' | 'Evolutif';
  energie?: 'Calme' | 'Dynamique' | 'Intense' | 'Equilibrée';
  intimite?: 'Discrète' | 'Chaleureuse' | 'Sensuelle' | 'Libre';
  latitude?: number;
  longitude?: number;
  distance_max_km?: number;
};

const WEIGHTS = {
  religion: 0.35,
  lien: 0.30,
  intimite: 0.20,
  energie: 0.15,
};

const lienCompat: Record<string, string[]> = {
  Fusionnel: ['Fusionnel', 'Stable'],
  Stable: ['Fusionnel', 'Stable', 'Evolutif'],
  Libre: ['Libre', 'Evolutif'],
  Evolutif: ['Stable', 'Libre', 'Evolutif'],
};

function scoreLien(a: Profil, b: Profil): number {
  if (a.type_lien_recherche === 'Libre' && b.type_lien_recherche === 'Fusionnel') return 0;
  if (a.type_lien_recherche === 'Fusionnel' && b.type_lien_recherche === 'Libre') return 0;
  const ok = lienCompat[a.type_lien_recherche]?.includes(b.type_lien_recherche) ? 1 : 0.5;
  return ok * 100;
}

function scoreSimple(a?: string, b?: string): number {
  if (!a || !b) return 50;
  return a === b ? 100 : 50;
}

export function calculateCompatibility(user: Profil, candidate: Profil) {
  const eliminations: string[] = [];

  // Age range check
  if (user.age_min_recherche != null && candidate.age < user.age_min_recherche) eliminations.push('age_min_user');
  if (user.age_max_recherche != null && candidate.age > user.age_max_recherche) eliminations.push('age_max_user');
  if (candidate.age_min_recherche != null && user.age < candidate.age_min_recherche) eliminations.push('age_min_candidate');
  if (candidate.age_max_recherche != null && user.age > candidate.age_max_recherche) eliminations.push('age_max_candidate');

  // Religion strict
  if ((user.religion_strict && user.religion && candidate.religion && user.religion !== candidate.religion) ||
      (candidate.religion_strict && user.religion && candidate.religion && user.religion !== candidate.religion)) {
    eliminations.push('religion_strict_incompatible');
  }

  // Distance
  if (user.latitude != null && user.longitude != null && candidate.latitude != null && candidate.longitude != null) {
    const dist = haversineKm(user.latitude, user.longitude, candidate.latitude, candidate.longitude);
    const max = user.distance_max_km ?? Infinity;
    if (dist > max) eliminations.push('distance_trop_lointaine');
  }

  const rel = user.religion && candidate.religion ? (user.religion === candidate.religion ? 100 : 0) : 50;
  const lien = scoreLien(user, candidate);
  const intimite = scoreSimple(user.intimite, candidate.intimite);
  const energie = scoreSimple(user.energie, candidate.energie);

  const total = rel * WEIGHTS.religion + lien * WEIGHTS.lien + intimite * WEIGHTS.intimite + energie * WEIGHTS.energie;

  return {
    eliminations,
    score: eliminations.length ? 0 : Math.round(total),
    breakdown: { rel, lien, intimite, energie, weights: WEIGHTS },
  };
}

export async function triggerRpcMatches(userId: string) {
  // Appel d'une RPC côté DB — à créer côté Supabase
  const { data, error } = await supabase.rpc('calculate_matches', { new_user_id: userId });
  if (error) throw error;
  return data;
}
