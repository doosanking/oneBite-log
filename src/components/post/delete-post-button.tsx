import { useOpenAlertModal } from "@/store/alert-modal";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useDeletePost } from "@/hooks/mutations/post/use-delete-post";
import { useNavigate } from "react-router";

export default function DeletePostButton({id}:{id:number}){
    const navigate = useNavigate();
    const openAlertModal = useOpenAlertModal();
    const {mutate:deletPost, isPending:isDeletePostPending} = useDeletePost({
        onSuccess:()=>{
            const pathname = window.location.pathname;
            if(pathname.startsWith(`/post/${id}`)){
                navigate("/",{replace:true});
            }
        },
        onError:()=>{
            toast.error("포스트 삭제에 실패했습니다.",{
                position:"top-center"
            })}
    });
    const handleDeleteClick=()=>{
        openAlertModal({
            title:"포스트 삭제",
            description:"삭제된 포스트는 되돌릴수 없습니다.",
            onPositive: ()=>{
                deletPost(id);
            },
            
        })

    }

    return (
        <Button 
            disabled={isDeletePostPending}
            className="cursor-pointer" 
            variant={"ghost"}
            onClick={handleDeleteClick}
        >
        삭제
        </Button>
    )
}