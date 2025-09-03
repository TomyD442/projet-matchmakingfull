// __mocks__/@supabase/supabase-js.ts
import argon2 from "argon2";
import { randomUUID } from "crypto";

//
// 🗄️ Fausse base en mémoire
//
const fakeDB = {
  utilisateurs: [] as any[],
  abonnements: [] as any[],
  messages: [] as any[],
  salons: [] as any[],
  paiements: [] as any[],
};

//
// 🛠️ Helpers
//
function genId() {
  return randomUUID(); // vrai UUID v4
}

function response<T>(data: T | null, error: any = null) {
  return { data, error };
}

//
// 📌 Client mock
//
export const createClient = () => {
  return {
    from: (table: keyof typeof fakeDB) => {
      return {
        // ➕ INSERT
        insert: (payload: any) => {
          const execInsert = async () => {
            if (!fakeDB[table]) return response(null, { message: `Table ${table} not mocked` });

            if (table === "utilisateurs") {
              const exists = fakeDB.utilisateurs.find((u) => u.email === payload.email);
              if (exists) {
                return response(null, { code: "23505", message: "duplicate key value violates unique constraint" });
              }
              if (!payload.password && !payload.password_hash) {
                return response(null, { message: "password is required" });
              }

              const password_hash =
                payload.password_hash || (await argon2.hash(payload.password));
              const { password, ...rest } = payload;

              const newUser = {
                ...rest,
                id: genId(),
                password_hash,
                created_at: new Date().toISOString(),
              };

              fakeDB.utilisateurs.push(newUser);
              return response([newUser], null);
            }

            const newRow = {
              ...payload,
              id: genId(),
              created_at: new Date().toISOString(),
            };
            (fakeDB[table] as any[]).push(newRow);
            return response([newRow], null);
          };

          return {
            select: (_fields?: string) => {
              return {
                single: async () => {
                  const { data, error } = await execInsert();
                  if (error) return { data: null, error };
                  return { data: data![0], error: null };
                },
              };
            },
          };
        },

        // 🔍 SELECT
        select: (_fields?: string) => {
          return {
            eq: (field: string, value: any) => {
              return {
                single: async () => {
                  const row = (fakeDB[table] as any[]).find((r) => r[field] === value);
                  if (!row) return response(null, { message: "not found" });
                  return response(row, null);
                },
                maybeSingle: async () => {
                  const row = (fakeDB[table] as any[]).find((r) => r[field] === value);
                  return response(row || null, null);
                },
              };
            },
          };
        },

        // ✏️ UPDATE
        update: (payload: any) => {
          return {
            eq: (field: string, value: any) => {
              const rows = fakeDB[table] as any[];
              const idx = rows.findIndex((r) => r[field] === value);
              if (idx === -1) return response(null, { message: "not found" });

              if (payload.password) {
                payload.password_hash = argon2.hash(payload.password);
                delete payload.password;
              }

              rows[idx] = { ...rows[idx], ...payload };

              return {
                select: (_fields?: string) => ({
                  single: async () => response(rows[idx], null),
                }),
              };
            },
          };
        },

        // 🗑️ DELETE
        delete: () => {
          return {
            eq: (field: string, value: any) => {
              const rows = fakeDB[table] as any[];
              const idx = rows.findIndex((r) => r[field] === value);
              if (idx === -1) return response(null, { message: "not found" });
              const deleted = rows.splice(idx, 1)[0];

              return {
                select: (_fields?: string) => ({
                  single: async () => response(deleted, null),
                }),
              };
            },
          };
        },
      };
    },
  };
};

//
// 🧹 Reset entre tests
//
export const __resetFakeDB = () => {
  Object.keys(fakeDB).forEach((k) => {
    (fakeDB as any)[k] = [];
  });
};
