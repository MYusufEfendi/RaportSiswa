import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    out: './drizzle',
    schema: './db/schema/*',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
        ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL ?? '')
            ? undefined
            : { rejectUnauthorized: false },
    },
});
