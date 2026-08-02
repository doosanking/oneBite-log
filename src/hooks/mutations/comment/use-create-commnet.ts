import { CreateComment } from "@/api/comment";
import { useProfileData } from "@/hooks/queries/use-profile-data";
import { QUERY_KEY } from "@/lib/constans";
import { useSession } from "@/store/session";
import type { Comment, useMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateComment(callbacks:useMutationCallback){

    const queryClient = useQueryClient();
    const session  = useSession();
    const {data:profile} = useProfileData(session?.user.id);
    return useMutation({
        mutationFn:CreateComment,
        onSuccess:(newComment)=>{
            if(callbacks?.onSuccess) callbacks.onSuccess();
            queryClient.setQueryData<Comment[]>(
                QUERY_KEY.comment.post(newComment.post_id),
                (comments)=>{
                    if(!comments) throw new Error("댓글이 없습니다.");
                    if(!profile) throw new Error("사용자 정보를 찾을 수 없습니다.");
                    return [{...newComment, author:profile}, ...comments]
                }
            )
        },
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error);
        }
    })
}