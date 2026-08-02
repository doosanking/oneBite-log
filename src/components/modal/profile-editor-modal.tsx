
import { useProfileData } from "@/hooks/queries/use-profile-data";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { useSession } from "@/store/session";
import FallBack from "../fallback";
import Loader from "../loader";
import defalutAvata from "@/assets/default-avatar.png";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useProfileEditorModal } from "@/store/profile-editor-modal";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useUpdateProfile } from "@/hooks/mutations/profile/use-update-profile";
import { toast } from "sonner";
type Image = {file:File; previewUrl: string};
export default function ProfileEditorModal(){

    const session = useSession();
    const {data:profile, error:fetchProfileError, isPending:isFetchProfilePending} = useProfileData(session?.user.id);

    const store = useProfileEditorModal();
    const {isOpen, actions:{close}} = store;

    const {mutate:updateProfile, isPending:isUpdateProfilePending} = useUpdateProfile({
        onSuccess:()=>{
            close();
        },
        onError:(error)=>{
            toast.error("프로필 수정에 실패 하였습니다.",{
                position:"top-center"
            })
        }
    });


    const [avatarImage, setAvatarImage] =  useState<Image | null>(null);
    const [nickname, setnickname] = useState("");
    const [bio, setBio] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);
    useEffect(()=>{
        if(!isOpen){
            if(avatarImage) URL.revokeObjectURL(avatarImage.previewUrl);
        }
    },[isOpen])

    useEffect(()=>{
        if(isOpen && profile){
            setnickname(profile.nickname);
            setBio(profile.bio);
            setAvatarImage(null);
        }
    },[profile, isOpen])
    const handleSelectImage = (e:ChangeEvent<HTMLInputElement>)=>{
        if(!e.target.files){
            return;
        }
        const file = e.target.files[0];

        if(avatarImage){
            URL.revokeObjectURL(avatarImage.previewUrl);
        }        
        setAvatarImage({
            file,
            previewUrl:URL.createObjectURL(file),
        });
    };

    const handleUpdateClick = () =>{
        if(nickname.trim() === "") return;
        updateProfile({
            userId:session!.user.id,
            nickname,
            bio,
            avatarImageFile:avatarImage?.file,
        })
    }

    return (
        <Dialog open={isOpen} onOpenChange={close}>
            <DialogContent className="flex flex-col gap-5">
                <DialogTitle>
                    프로필 수정하기
                </DialogTitle>
                {fetchProfileError && <FallBack/>}
                {isFetchProfilePending && <Loader/>}
                {!fetchProfileError && !isFetchProfilePending && (<>
                    <div className="flex flex-col gap-2">
                        <div>프로필 이미지</div>
                        <input 
                            ref={fileInputRef}
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleSelectImage}                            
                        />
                        <img 
                            onClick={()=>{
                                if(fileInputRef.current) fileInputRef.current.click();
                            }}
                            className="h-20 w-20 cursor-pointer rounded-full object-cover" 
                            src={avatarImage?.previewUrl || profile.avatar_url || defalutAvata}
                        />
                    </div>


                    <div className="flex flex-col gap-2">
                        <div className="text-muted-foreground">닉네임</div>
                        <Input 
                            disabled={isUpdateProfilePending}
                            value={nickname}
                            onChange={e=>setnickname(e.target.value)}
                        />
                    </div>     

                    <div className="flex flex-col gap-2">
                        <div className="text-muted-foreground">소개</div>
                        <Input
                            disabled={isUpdateProfilePending}
                            value={bio}
                            onChange={e=>setBio(e.target.value)}
                        />
                    </div>            
                    <Button
                     disabled={isUpdateProfilePending}
                     onClick={handleUpdateClick}
                     className="cursor-pointer"
                     >수정하기</Button>                           
                </>)}
            </DialogContent>
        </Dialog>
    )
}