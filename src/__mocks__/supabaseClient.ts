import { randomUUID } from "crypto";

type Table = "utilisateurs" | "abonnements" | "paiements" | "messages" | "salons";

let db: Record<Table, any[]> = {
  utilisateurs: [],
  abonnements: [],
  paiements: [],
  messages: [],
  salons: [],
};

export function resetMockDb() {
  db = {
    utilisateurs: [],
    abonnements: [],
    paiements: [],
    messages: [],
    salons: [],
  };
}

function response(data: any, error: any = null) {
  return { data, error };
}

export const supabase = {
  from: (table: Table) => {
    if (!db[table]) throw new Error(`Table non mockée: ${table}`);

    return {
      // --- INSERT ---
      insert: (payload: any) => {
        const rows = Array.isArray(payload) ? payload : [payload];
        const inserted = rows.map((row) => ({
          id: randomUUID(),
          ...row,
          created_at: new Date().toISOString(),
        }));
        db[table].push(...inserted);

        return {
          select: () => ({
            single: () => response(inserted[0]),
          }),
        };
      },

      // --- SELECT ---
      select: (_fields?: string) => {
        return {
          eq: (field: string, value: any) => {
            const rows = db[table].filter((r) => r[field] === value);
            return {
              maybeSingle: () => response(rows[0] ?? null),
              single: () =>
                rows.length
                  ? response(rows[0])
                  : response(null, { message: "Not found" }),
            };
          },
        };
      },

      // --- UPDATE ---
      update: (payload: any) => ({
        eq: (field: string, value: any) => {
          const idx = db[table].findIndex((r) => r[field] === value);
          if (idx === -1) {
            return {
              select: () => ({
                single: () => response(null, { message: "Not found" }),
              }),
            };
          }
          db[table][idx] = { ...db[table][idx], ...payload };
          return {
            select: () => ({
              single: () => response(db[table][idx]),
            }),
          };
        },
      }),

      // --- DELETE ---
      delete: () => ({
        eq: (field: string, value: any) => {
          const idx = db[table].findIndex((r) => r[field] === value);
          if (idx === -1) return response(null, { message: "Not found" });
          const removed = db[table].splice(idx, 1)[0];
          return response(removed);
        },
      }),
    };
  },
};
