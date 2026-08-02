import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSignUp } from "@/hooks/mutations/auth/use-sign-up";
import { generateErrorMessage } from "@/lib/error";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

export default function SingUpPage(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {mutate: singUp,isPending:isSignUpPending} = useSignUp({
        onError:(error)=>{
            const message = generateErrorMessage(error);
            toast.error(message,{
                position:"top-center",
            });
        }
    });
    const handelSingUpclick= ()=>{
        if(email.trim()==="") return;
        if(password.trim()==="")return;

        singUp({
            email, password,
        });
        
    }

    return(
        <div className="flex flex-col gap-8">
            <div className="text-x1 font-bold">회원가입</div>
            <div className="flex flex-col gap-2">
                <Input value={email} 
                    disabled={isSignUpPending}
                    onChange={(e)=> setEmail(e.target.value)}
                    className="py-6" 
                    type="email" placeholder="abc@email.com"/>
                <Input value={password}
                    disabled={isSignUpPending}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="py-6" 
                    type="password" placeholder="password"/>
            </div>
            <div>
                <Button disabled={isSignUpPending} onClick={handelSingUpclick} className="w-full">회원가입</Button>
            </div>
            <div>
                <Link className="text-muted-foreground hover:underline" to={"/sing-in"}>이미 계정이 있다면? 로그인</Link>
            </div>
        </div>
    )
}