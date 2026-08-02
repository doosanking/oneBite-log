import { deleteComment } from "@/api/comment";
import { QUERY_KEY } from "@/lib/constans";
import type { Comment, useMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useDeleteComment(callbacks:useMutationCallback){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:deleteComment,
        onSuccess:(deletedComment)=>{
            if(callbacks?.onSuccess) callbacks.onSuccess();
            queryClient.setQueryData<Comment[]>(
                QUERY_KEY.comment.post(deletedComment.post_id),
                (comments) => {
                    if(!comments) throw Error("댓글이 존재하지 않습니다.");

                    return comments.filter((comment)=>comment.id !== deletedComment.id);
                },

            );
        },
        onError:(error) =>{
            if(callbacks?.onError) callbacks.onError(error);
        }
    })
}