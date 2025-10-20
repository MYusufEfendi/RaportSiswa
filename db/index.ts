import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Define it in your environment before starting the app.");
}

const isLocalConnection = /localhost|127\.0\.0\.1/.test(connectionString);

const pool = new Pool({
  connectionString,
  ssl: isLocalConnection
    ? false
    : {
        rejectUnauthorized: false,
      },
});

export const db = drizzle(pool);
