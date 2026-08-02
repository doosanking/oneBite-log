import FallBack from "@/components/fallback";
import Loader from "@/components/loader";
import { useProfileData } from "@/hooks/queries/use-profile-data"
import defaultAvata from "@/assets/default-avatar.png";
import { useSession } from "@/store/session";
import EditPostButton from "@/components/post/edit-post-button";
import EditProfileButton from "./edit-profile-button";

export default function ProfileInfo({userId}:{userId:string}){
    const session = useSession();
    const isMine = session?.user.id === userId;
    const {data:profile, error:fetchProfileError, isPending:isProfilePending} = useProfileData(userId);
    if(fetchProfileError) return <FallBack/>
    if(isProfilePending) return <Loader/>
    return <div className="flex flex-col items-center justify-center gap-5">     
                   
                <img src={profile.avatar_url || defaultAvata} 
                    className="h-30 w-30 rounded-full object-cover"
                />
                <div className="flex flex-col items-center gap-2">
                    <div className="text-x1 font-bold">{profile.nickname}</div>
                    <div className="text-muted-foreground">{profile.bio}</div>
                </div>
                {isMine && <EditProfileButton/>}
            </div>
        

}