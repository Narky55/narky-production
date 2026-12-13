import ClientJournal from "../client-journal";
import MembershipCard from "../membership-card";
import {requireChatGPTUser} from "../chatgpt-auth";
import {getMembership,getStripePaymentLink,hasAppAccess,stripeBillingMode} from "../../lib/billing";

export const dynamic="force-dynamic";

export default async function AppPage({searchParams}:{searchParams:Promise<{billing?:string}>}){
  const user=await requireChatGPTUser("/app");
  const membership=await getMembership(user.userId);
  if(!hasAppAccess(membership?.status)){
    const params=await searchParams;
    return <MembershipCard user={user} checkoutUrl={getStripePaymentLink(user)} billingMode={stripeBillingMode()} pending={params.billing==="success"}/>;
  }
  return <ClientJournal userName={user.displayName} signedIn={true} signInPath="/app"/>;
}
