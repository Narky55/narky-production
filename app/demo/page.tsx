import ClientJournal from "../client-journal";
import {chatGPTSignInPath, getChatGPTUser} from "../chatgpt-auth";

export const dynamic="force-dynamic";

export default async function DemoPage(){
  const user=await getChatGPTUser();
  return <ClientJournal userName={user?.displayName??"Demo visitor"} signedIn={false} signInPath={chatGPTSignInPath("/app")}/>;
}
