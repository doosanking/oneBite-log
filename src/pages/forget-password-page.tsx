import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRequestPasswordResetEmail } from "@/hooks/mutations/auth/use-request-password-reset-email";
import { generateErrorMessage } from "@/lib/error";
import { useState } from "react";
import { toast } from "sonner";

export default function ForgetPasswordPage(){
    const [email, setEmail] = useState("");
    const {
        mutate:requestPasswordResetEmail,
        isPending:isRequestPasswordResetEmailPending
    } = useRequestPasswordResetEmail({
        onSuccess:()=>{
            toast.info("인증이 완료 되었습니다.",{
                position:"top-center"
            });
            setEmail("");
        },
        onError:(error)=>{
            const message = generateErrorMessage(error);
            toast.error(message,{
                position:"top-center"
            })
        }
    });

    const handleSendEmailClick =()=>{
        if(email.trim() ==="") return;
        requestPasswordResetEmail(email);
    }

    return(
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1">
                <div className="text-x1 font-bold">비밀번호를 잊으셨나요?</div>
                <div className="text-muted-foreground">이메일로 비밀번호를 재설정 할 수 있는 이메일 전송</div>
            </div>
            <div className="flex flex-col gap-3">
                <Input value={email} onChange={(e)=>setEmail(e.target.value)} className="py-6" placeholder="example@nate.com"/>
                <Button disabled={isRequestPasswordResetEmailPending} onClick={handleSendEmailClick} className="w-full" >인증 메일 요청하기</Button>
            </div>
        </div>
    )
}