import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { exitPlanChecks } from "@/db/schema";
import { getActiveMemberUser } from "@/lib/billing";

export async function GET() {
  const user=await getActiveMemberUser(); if(!user)return NextResponse.json({error:"Active membership required"},{status:403});
  const rows=await getDb().select().from(exitPlanChecks).where(eq(exitPlanChecks.ownerId,user.userId));
  return NextResponse.json(rows.filter(row=>row.completed).map(row=>row.itemKey));
}

export async function PUT(request:Request) {
  const user=await getActiveMemberUser(); if(!user)return NextResponse.json({error:"Active membership required"},{status:403});
  const {itemKey,completed}=await request.json() as {itemKey?:string,completed?:boolean};
  if(!itemKey||typeof completed!=="boolean"||itemKey.length>100)return NextResponse.json({error:"Invalid checklist item"},{status:400});
  const db=getDb(); const existing=await db.select().from(exitPlanChecks).where(and(eq(exitPlanChecks.ownerId,user.userId),eq(exitPlanChecks.itemKey,itemKey))).limit(1);
  if(existing.length)await db.update(exitPlanChecks).set({completed,updatedAt:Date.now()}).where(eq(exitPlanChecks.id,existing[0].id));
  else await db.insert(exitPlanChecks).values({id:crypto.randomUUID(),ownerId:user.userId,itemKey,completed,updatedAt:Date.now()});
  return NextResponse.json({ok:true});
}
