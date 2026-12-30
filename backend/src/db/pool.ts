import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL || null;

if (!connectionString) throw new Error("No connection string");

export const pool = new Pool({
  connectionString: connectionString,
});
