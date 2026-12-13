import { z } from "zod";
const date = z.string().max(100).refine(v => Number.isFinite(Date.parse(v)), "Invalid date");
const text = z.string().max(20000);
export const memberSchema = z.object({id:z.string().min(1).max(200),name:z.string().trim().min(1).max(200),relationship:z.string().max(200)});
export const calendarEventSchema = z.object({id:z.string().min(1).max(200),title:z.string().max(1000),start:date,end:date.optional(),location:z.string().max(1000).optional()});
export const calendarSchema = z.object({name:z.string().max(200),events:z.array(calendarEventSchema).max(2000)});
export const settingsSchema = z.object({householdMembers:z.array(memberSchema).max(200).optional(),calendar:calendarSchema.optional()});
export const settingsUpdateSchema = settingsSchema.extend({revision:z.number().int().nonnegative()});
const fileReference = z.object({id:z.string().max(200).optional(),fileName:z.string().max(1000),contentType:z.string().max(200).optional(),sizeBytes:z.number().nonnegative().optional(),url:z.string().max(2000).optional()});
const incident = z.object({id:z.string().min(1).max(200),title:z.string().min(1).max(1000),occurredAt:date,behaviorType:z.string().max(200),severity:z.number().int().min(1).max(5),notes:text,impact:text.default(""),witnesses:text.default(""),attachments:z.array(fileReference).max(100).default([]),jurisdiction:z.string().max(200).default("")});
const parenting = z.object({id:z.string().min(1).max(200),childName:z.string().min(1).max(200),scheduledStart:date,scheduledEnd:date,actualStart:date.nullish(),actualEnd:date.nullish(),exchangeLocation:z.string().max(1000).default(""),status:z.enum(["Scheduled","Completed","Late start","Early end","Missed","Changed"]),notes:text.default(""),photos:z.array(fileReference).max(100).default([])}).refine(v=>Date.parse(v.scheduledEnd)>Date.parse(v.scheduledStart),"Parenting end must follow start");
export const deviceSchema = z.object({format:z.enum(["narky-device-export-v1","narky-device-export-v2"]),exportedAt:date.optional(),incidents:z.array(incident).max(500).default([]),parentingRecords:z.array(parenting).max(500).default([]),householdMembers:z.array(memberSchema).max(200).nullish().transform(v=>v??[]),calendar:calendarSchema.nullish(),documentsChecklist:z.array(z.string().min(1).max(100)).max(200).nullish().transform(v=>v??[])});
export type DeviceData = z.infer<typeof deviceSchema>;
export type AccountSettings = {householdMembers:z.infer<typeof memberSchema>[];calendar:z.infer<typeof calendarSchema>};
export const DEVICE_KEYS = ["narky-demo-incidents","narky-demo-parenting","narky-household-members","pattern-journal-calendar","narky-demo-exit-plan"];
export function mergeById<T extends {id:string}>(existing:T[], incoming:T[]):T[]{const map=new Map(existing.map(v=>[v.id,v]));for(const v of incoming)if(!map.has(v.id))map.set(v.id,v);return [...map.values()];}
export function mergeSettings(existing:AccountSettings,data:DeviceData):AccountSettings{return {householdMembers:mergeById(existing.householdMembers,data.householdMembers),calendar:data.calendar?{name:existing.calendar.events.length?existing.calendar.name:data.calendar.name,events:mergeById(existing.calendar.events,data.calendar.events)}:existing.calendar};}
export function referenceCount(data:DeviceData){return data.incidents.reduce((n,v)=>n+v.attachments.length,0)+data.parentingRecords.reduce((n,v)=>n+v.photos.length,0);}
