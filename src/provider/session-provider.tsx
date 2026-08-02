import { useIssessionLoaded, useSession, useSetSession } from "@/store/session";
import { useEffect, type ReactNode } from "react";

import { supabase } from "../lib/supabase";
import GlobalLayout from "@/components/layout/global-layout";
import { useProfileData } from "@/hooks/queries/use-profile-data";
import GlobalLoader from "@/components/globak-loader";

export default function SessionProvier({
    children
}:{
    children:ReactNode
}){
  const session = useSession();
  const setSession = useSetSession();
  const isSessionLoaded = useIssessionLoaded();

  //isPending 결과는 상관없이 호출 중인거만 체크
  //isLoading은 queryfn이 실행되는중에만 true
  const {data:profile, isLoading:isProfileLoading} = useProfileData(session?.user.id);

  useEffect(()=>{
    supabase.auth.onAuthStateChange((event,session)=>{
      setSession(session);
    });
  },[]);

  if(!isSessionLoaded){
      return <GlobalLayout/>
  }
  if(isProfileLoading) return <GlobalLoader/>
  return children;
}