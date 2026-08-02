import { fetchComments } from "@/api/comment";
import { QUERY_KEY } from "@/lib/constans";
import { useQuery } from "@tanstack/react-query";

export function useCommentsData(postId:number){

    return useQuery({
        queryKey: QUERY_KEY.comment.post(postId),
        queryFn:()=>fetchComments(postId),
    })
}