import { Button } from "@/components/ui/button";
import { useOpenEditPostModal } from "@/store/post-editor-modal";
import { useOpenProfileEditorModal } from "@/store/profile-editor-modal";

export default function EditProfileButton(){

    const openProfileEditorModal = useOpenProfileEditorModal();

    return(
        <Button variant={'secondary'} className="cursor-pointer" onClick={openProfileEditorModal}>
            프로필 수정
        </Button>

    )
}