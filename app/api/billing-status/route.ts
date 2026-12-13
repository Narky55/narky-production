import {env} from '@/lib/vercel-env';
import {getChatGPTUser} from '@/app/chatgpt-auth';
import {getMembership,getStripePaymentLink,stripeBillingMode,hasAppAccess} from '@/lib/billing';
export async function GET(){const user=await getChatGPTUser();if(!user)return Response.json({error:'Sign in required'},{status:401});const membership=await getMembership(user.userId);return Response.json({status:membership?.status||'inactive',active:hasAppAccess(membership?.status),mode:stripeBillingMode(),checkoutReady:Boolean(getStripePaymentLink(user)),portalReady:Boolean(env.STRIPE_API_KEY&&membership?.stripeCustomerId),cancelAtPeriodEnd:membership?.cancelAtPeriodEnd||false,currentPeriodEnd:membership?.currentPeriodEnd},{headers:{'Cache-Control':'private, no-store'}});}
