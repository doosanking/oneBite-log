import { createProfile, fetchProfile } from "@/api/profile";
import { QUERY_KEY } from "@/lib/constans";
import { useSession } from "@/store/session";
import { PostgrestError } from "@supabase/supabase-js";
import { useQuery } from "@tanstack/react-query";

export function useProfileData(userId?:string){
    const session = useSession();
    const isMine = userId === session?.user.id;

    return useQuery({
        queryKey : QUERY_KEY.profile.byId(userId!),
        queryFn: async()=>{
            try{
                const profile = await fetchProfile(userId!)
                return profile;
            }catch(error){
               if(isMine)await createProfile(userId!);
            }
        },
        enabled:!!userId
    })
}

