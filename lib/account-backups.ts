import {env} from '@/lib/vercel-env';
const tables=['incidents','attachments','parenting_records','parenting_media','audit_events','exit_plan_checks','account_settings'] as const;
type Row=Record<string,any>;
export type Snapshot={format:'narky-server-backup-v1';id:string;ownerId:string;createdAt:string;tables:Record<string,Row[]>;files:{key:string;backupKey:string;name:string;size:number;contentType:string}[]};
export async function createSnapshot(ownerId:string){
 const id=crypto.randomUUID(),prefix=`backups/${ownerId}/${id}/`,snapshot:Snapshot={format:'narky-server-backup-v1',id,ownerId,createdAt:new Date().toISOString(),tables:{},files:[]};
 // D1 batch reads capture one consistent set of structured account data.
 const results=await env.DB.batch(tables.map(t=>env.DB.prepare(`SELECT * FROM ${t} WHERE owner_id = ?`).bind(ownerId)));
 tables.forEach((t,i)=>snapshot.tables[t]=results[i].results as Row[]);
 try{
 for(const row of [...snapshot.tables.attachments,...snapshot.tables.parenting_media]){
 const original=await env.BUCKET.get(row.object_key);if(!original)throw Error(`An original file is unavailable: ${row.file_name}. Backup not completed.`);
 const backupKey=prefix+'files/'+crypto.randomUUID();await env.BUCKET.put(backupKey,original.body,{httpMetadata:original.httpMetadata});
 snapshot.files.push({key:row.object_key,backupKey,name:row.file_name,size:original.size,contentType:row.content_type});
 }
 await env.BUCKET.put(prefix+'manifest.json',JSON.stringify(snapshot),{httpMetadata:{contentType:'application/json'}});
 return snapshot;
 }catch(e){if(snapshot.files.length)await env.BUCKET.delete(snapshot.files.map(f=>f.backupKey));throw e;}
}
export async function readSnapshot(ownerId:string,id:string){if(!/^[0-9a-f-]{36}$/.test(id))return null;const object=await env.BUCKET.get(`backups/${ownerId}/${id}/manifest.json`);if(!object)return null;const snapshot=await object.json<Snapshot>();return snapshot.ownerId===ownerId?snapshot:null;}
export async function restoreSnapshot(snapshot:Snapshot){
 // Restore missing rows only. Never replace current records, integrity details or account preferences.
 const available=[];
 for(const file of snapshot.files){const existing=await env.BUCKET.head(file.key);if(!existing){const archived=await env.BUCKET.get(file.backupKey);if(!archived)throw Error('Backup file is unavailable; restoration stopped.');available.push({file,archived});}}
 for(const {file,archived}of available)await env.BUCKET.put(file.key,archived.body,{httpMetadata:archived.httpMetadata});
 const statements=[];
 for(const table of tables){for(const row of snapshot.tables[table]||[]){if(row.owner_id!==snapshot.ownerId)throw Error('Backup ownership mismatch.');const columns=Object.keys(row);if(columns.some(k=>!/^\w+$/.test(k)))throw Error('Invalid backup column.');statements.push(env.DB.prepare(`INSERT OR IGNORE INTO ${table} (${columns.join(',')}) VALUES (${columns.map(()=>'?').join(',')})`).bind(...columns.map(k=>row[k])));}}
 const results=statements.length?await env.DB.batch(statements):[];
 return results.reduce((n,r)=>n+(r.meta.changes||0),0);
}
export async function purgeSnapshots(ownerId:string){let cursor:string|undefined;do{const list=await env.BUCKET.list({prefix:`backups/${ownerId}/`,cursor});if(list.objects.length)await env.BUCKET.delete(list.objects.map(o=>o.key));cursor=list.truncated?list.cursor:undefined;}while(cursor);}
// Portable TAR archive, streamed so original uploads need not fit into Worker memory.
export function snapshotArchive(snapshot:Snapshot){
 const encoder=new TextEncoder();
 function header(name:string,size:number){const bytes=new Uint8Array(512);const put=(value:string,offset:number,length:number)=>bytes.set(encoder.encode(value).slice(0,length),offset);put(name,0,100);put('0000600\0',100,8);put('0000000\0',108,8);put('0000000\0',116,8);put(size.toString(8).padStart(11,'0')+'\0',124,12);put(Math.floor(Date.parse(snapshot.createdAt)/1000).toString(8).padStart(11,'0')+'\0',136,12);bytes.fill(32,148,156);put('0',156,1);put('ustar\0',257,6);put('00',263,2);const checksum=bytes.reduce((a,b)=>a+b,0);put(checksum.toString(8).padStart(6,'0')+'\0 ',148,8);return bytes;}
 async function* archive(){const manifest=encoder.encode(JSON.stringify(snapshot,null,2));yield header('account.json',manifest.length);yield manifest;if(manifest.length%512)yield new Uint8Array(512-manifest.length%512);for(let i=0;i<snapshot.files.length;i++){const file=snapshot.files[i],object=await env.BUCKET.get(file.backupKey);if(!object)throw Error('Backup file unavailable');yield header(`media/${i+1}-${file.name.replace(/[^a-zA-Z0-9._-]/g,'_').slice(0,65)}`,object.size);const reader=object.body.getReader();try{while(true){const {done,value}=await reader.read();if(done)break;yield value;}}finally{reader.releaseLock();}if(object.size%512)yield new Uint8Array(512-object.size%512);}yield new Uint8Array(1024);}
 const iterator=archive();return new ReadableStream<Uint8Array>({async pull(controller){try{const next=await iterator.next();if(next.done)controller.close();else controller.enqueue(next.value);}catch(e){controller.error(e);}},async cancel(){await iterator.return(undefined);}});
}
