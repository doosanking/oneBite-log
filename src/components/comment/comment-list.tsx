import CommentItem from "@/components/comment/comment-item";
import { useCommentsData } from "@/hooks/queries/use-comment-data";
import FallBack from "../fallback";
import Loader from "../loader";
import type { Comment, NestedComment } from "@/types";
import { Children } from "react";


function toNestedComments(commnets:Comment[]):NestedComment[]{
  const result : NestedComment[] = [];
  
  commnets.forEach((comment)=>{
    if(!comment.root_comment_id){
      result.push({...comment, children:[]})
    }else{
      const rootCommentIndex = result.findIndex(
        (item) => item.id === comment.root_comment_id,
      );
      


      const parentComment = commnets.find((item)=> item.id === comment.parent_comment_id);
      if (rootCommentIndex === -1) {
        return;
      }

      if(!parentComment){
        return;
      }
      result[rootCommentIndex].children.push({
        ...comment,
        children:[],
        parentComment,
      });
    };
  })
  return result;
}

export default function CommentList({postId}:{postId:number}) {
  const {
      data:commnets,
      error:fetchCommentError, 
      isPending:isFetchCommentsPending
  } = useCommentsData(postId);

  if(fetchCommentError) return <FallBack/>
  if(isFetchCommentsPending) return <Loader/>
  
  const nestedComments = toNestedComments(commnets);

  return (
    <div className="flex flex-col gap-5">
      {nestedComments.map((comment) => (<CommentItem key={comment.id} {...comment}/>))}
    </div>
  );
}