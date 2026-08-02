import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useProfileData } from "@/hooks/queries/use-profile-data";
import { useSession } from "@/store/session"
import defaultAvatar from "@/assets/default-avatar.png";
import { PopoverClose } from "@radix-ui/react-popover";
import { Link } from "react-router";
import { singOut } from "@/api/auth";
export default function ProfileButton(){

    const session = useSession();

    if(!session) return null;

    const {data:profile} = useProfileData(session?.user.id)
    
    return(
        <Popover>
            <PopoverTrigger>
                <img className="h-6  w-6 cursor-pointer object-cover" src={profile?.avatar_url || defaultAvatar}/>
            </PopoverTrigger>
            <PopoverContent className="flex flex-col w-40 p-0">
                <PopoverClose asChild>   
                    <Link to={`/profile/${session.user.id}`}>
                    <div className="hover:bg-muted cursor-pointer px-4 py-3 text-sm">프리필</div>
                    </Link>
                </PopoverClose>
                <PopoverClose asChild>                                           
                    <div onClick={singOut} className="hover:bg-muted cursor-pointer px-4 py-3 text-sm">로그아웃</div>
                </PopoverClose>
            </PopoverContent>

        </Popover>
    )
}