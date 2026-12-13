import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";
let client:ReturnType<typeof postgres>|undefined;
let database:ReturnType<typeof drizzle<typeof schema>>|undefined;
export function getSql(){const url=process.env.DATABASE_URL;if(!url)throw new Error("DATABASE_URL is not configured. Use the Supabase transaction-pooler connection string.");return client??=postgres(url,{prepare:false,max:5,ssl:"require"});}
export function getDb(){return database??=drizzle(getSql(),{schema});}
