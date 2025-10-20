#!/usr/bin/env tsx

import { randomBytes } from "crypto";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve } from "path";

function parseArgs() {
  const args = process.argv.slice(2);
  const config: Record<string, string | undefined> = {};

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2);
    const value = args[i + 1];
    if (!value || value.startsWith("--")) {
      throw new Error(`Missing value for flag --${key}`);
    }
    config[key] = value;
    i += 1;
  }

  return config;
}

function ensureSecret(existing: string | undefined) {
  if (existing && existing.trim().length >= 16) return existing.trim();
  return randomBytes(32).toString("hex");
}

function upsertEnv(env: string, key: string, value: string) {
  const pattern = new RegExp(`^${key}=.*$`, "m");
  if (pattern.test(env)) {
    return env.replace(pattern, `${key}=${value}`);
  }
  const suffix = env.endsWith("\n") ? "" : "\n";
  return `${env}${suffix}${key}=${value}\n`;
}

function main() {
  const cwd = process.cwd();
  const envPath = resolve(cwd, ".env");
  const args = parseArgs();
  const {
    "project-url": projectUrl,
    "anon-key": anonKey,
    "service-role-key": serviceRoleKey,
    "database-url": databaseUrl,
    "better-auth-url": betterAuthUrl,
  } = args;

  if (!projectUrl) throw new Error("--project-url is required");
  if (!anonKey) throw new Error("--anon-key is required");

  const envValue = existsSync(envPath)
    ? readFileSync(envPath, "utf8")
    : "";

  const secret = ensureSecret(process.env.BETTER_AUTH_SECRET);
  const betterAuth = betterAuthUrl ?? process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
  const nextPublicBetterAuth = process.env.NEXT_PUBLIC_BETTER_AUTH_URL ?? betterAuth;
  const dbUrl = databaseUrl ?? process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5433/postgres";

  let updated = envValue;
  updated = upsertEnv(updated, "DATABASE_URL", dbUrl);
  updated = upsertEnv(updated, "BETTER_AUTH_SECRET", secret);
  updated = upsertEnv(updated, "BETTER_AUTH_URL", betterAuth);
  updated = upsertEnv(updated, "NEXT_PUBLIC_BETTER_AUTH_URL", nextPublicBetterAuth);
  updated = upsertEnv(updated, "NEXT_PUBLIC_SUPABASE_URL", projectUrl);
  updated = upsertEnv(updated, "NEXT_PUBLIC_SUPABASE_ANON_KEY", anonKey);

  if (serviceRoleKey) {
    updated = upsertEnv(updated, "SUPABASE_SERVICE_ROLE_KEY", serviceRoleKey);
  }

  writeFileSync(envPath, updated, "utf8");

  const message = [
    "Supabase env configuration complete!",
    `  NEXT_PUBLIC_SUPABASE_URL=${projectUrl}`,
    `  NEXT_PUBLIC_SUPABASE_ANON_KEY=${anonKey.slice(0, 6)}…`,
    serviceRoleKey ? `  SUPABASE_SERVICE_ROLE_KEY=${serviceRoleKey.slice(0, 6)}…` : "",
    `  BETTER_AUTH_URL=${betterAuth}`,
    `  DATABASE_URL=${dbUrl}`,
  ]
    .filter(Boolean)
    .join("\n");

  console.log(message);
}

try {
  main();
} catch (error) {
  console.error("Failed to configure Supabase env:");
  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(error);
  }
  process.exit(1);
}
