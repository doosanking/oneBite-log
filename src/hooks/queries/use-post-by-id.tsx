import { fetchPostById } from "@/api/post";
import { QUERY_KEY } from "@/lib/constans";
import { useSession } from "@/store/session";
import { useQuery } from "@tanstack/react-query";

export function usePostByIdData({postId, type}:{postId:number,type:"FEED"|"DETAIL"}){
    const session = useSession();
    return useQuery({
        queryKey:QUERY_KEY.post.byId(postId),
        queryFn: ()=> fetchPostById({
            postId,
            userId:session!.user.id
        }),
        enabled: type==="FEED" ? false : true,
    });
}