import {createClient} from "@supabase/supabase-js";
export const PRIVATE_BUCKET=process.env.SUPABASE_STORAGE_BUCKET||"private-evidence";
export function supabaseAdmin(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!key)throw new Error("Supabase server credentials are not configured.");return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});}
