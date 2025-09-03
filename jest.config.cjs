/** @type {import('ts-jest').JestConfigWithTsJest} */
const dotenv = require("dotenv");

dotenv.config({ path: ".env.test" });

module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/__tests__/**/*.test.ts"],
  moduleFileExtensions: ["ts", "js", "json"],
  clearMocks: true,
  verbose: true,
  detectOpenHandles: true,

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleNameMapper: {
    "^@supabase/supabase-js$": "<rootDir>/src/__mocks__/@supabase/supabase-js.ts",
    "^../src/config/supabaseClient$": "<rootDir>/src/__mocks__/supabaseClient.ts",
  }
};
