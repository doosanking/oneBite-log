import { updateComment } from "@/api/comment";
import { QUERY_KEY } from "@/lib/constans";
import type { Comment,  useMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useUpdateComment(callbacks:useMutationCallback){

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:updateComment,
        onSuccess: (updatedComment) => {
            if (callbacks?.onSuccess) callbacks.onSuccess();

            queryClient.setQueryData<Comment[]>(
                QUERY_KEY.comment.post(updatedComment.post_id),
                (comments) => {
                    if (!comments) return comments;

                    return comments.map((comment) => {
                        if (comment.id === updatedComment.id) {
                            return {
                                ...comment,
                                ...updatedComment,
                            };
                        }

                        return comment;
                    });
                }
            );
        },
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error)
        }
    })
}