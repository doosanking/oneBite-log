import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useCreateComment } from "@/hooks/mutations/comment/use-create-commnet";
import { toast } from "sonner";
import useUpdateComment from "@/hooks/mutations/comment/use-update-comment";
type CreateMode = {
  type:"CREATE",
  postId : number
}

type EditMode ={
  type:"EDIT",
  commentId : number,
  initialContent : string,
  onClose:()=>void,
  postId : number,
}

type ReplyMode ={
  type: "REPLY",
  postId: number,
  parentCommnetId:number,
  rootCommentId:number,
  onClose:()=>void,
}

type Props = CreateMode | EditMode | ReplyMode;
export default function CommentEditor(props:Props) {
  const [content, setContent] = useState("");
  const {mutate:createCommnet, isPending:createIsPending} = useCreateComment({
    onSuccess:()=>{
      setContent("");
      if(props.type === "REPLY"){
        props.onClose();
      }
    },
    onError:(error)=>{
      toast.error("댓글추가에 실패했습니다.",{
        position:"top-center"
      })
    }
  })
  
  const {mutate:updateComment, isPending:updateIsPending} = useUpdateComment({
    onSuccess:()=>{
      (props as EditMode).onClose();
    },
    onError:(error)=>{
      toast.error("댓글수정에 실패했습니다.",{
        position:"top-center"
      })
    }
  })



  useEffect(()=>{
    if(props.type === "EDIT"){
      setContent(props.initialContent);
    }
  },[])

  const handleSubmitClick = ()=>{
    if(content.trim() === "") return;
    if(props.type === "CREATE"){
      //api 댓글 추가
      createCommnet({
        postId: props.postId,
        content,
      });
    }else if(props.type === "REPLY"){
      createCommnet({
        postId: props.postId,
        content,
        parentCommentId:props.parentCommnetId,
        rootCommentId:props.rootCommentId,
      });
    }else{
      updateComment({
          id:props.commentId,
          content,
      });
    }
  };

  const isPending = createIsPending || updateIsPending;

  return (
    <div className="flex flex-col gap-2">
      <Textarea disabled={isPending} value={content} onChange={e=>setContent(e.target.value)} />
      <div className="flex justify-end gap-2">
        {props.type ==="EDIT" || props.type ==="REPLY" && <Button disabled={isPending} variant={"outline"} onClick={()=>props.onClose()}>취소</Button>}
        <Button disabled={isPending} onClick={handleSubmitClick}>작성</Button>
      </div>
    </div>
  );
}