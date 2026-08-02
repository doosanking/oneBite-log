import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSignInWithPassword } from "@/hooks/mutations/auth/use-sing-in";
import { useState } from "react";
import { Link } from "react-router";
import githubLogo from "@/assets/github-mark.svg";
import { useSignInWithOAuth } from "@/hooks/mutations/auth/use-sign-in-with-oauth";
import { toast } from "sonner";
import { generateErrorMessage } from "@/lib/error";
export default function SingIpPage(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {mutate:signInPassword,isPending:isSignPasswordPending} = useSignInWithPassword({
        
         onError:(error)=>{
            const message = generateErrorMessage(error);
            toast.error(message,{
                position:"top-center",
            });
            setPassword("");
         },
    });
    const {mutate:signInOauth,isPending:isSignOAuthPending} = useSignInWithOAuth({

        onError:(error)=>{
            const message = generateErrorMessage(error);
            toast.error(message,{
                position:"top-center",
            });
        }
    });

    const handleSingInWithPasswordClick = ()=>{
        if(!email.trim()) return;
        if(!password.trim()) return;
        signInPassword({
            email,
            password
        });

    }

    const handleSignInWithGitHubClick = ()=>{
        signInOauth('github');
    }
    const isPending = isSignOAuthPending || isSignPasswordPending;
    return(
        <div className="flex flex-col gap-8">
            <div className="text-x1 font-bold">로그인</div>
            <div className="flex flex-col gap-2">
                <Input
                    disabled={isPending}
                    value={email} 
                    onChange={(e)=> setEmail(e.target.value)}
                    className="py-6" 
                    type="email" placeholder="abc@email.com"/>
                <Input 
                    disabled={isPending}
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="py-6" 
                    type="password" placeholder="password"/>
            </div>
            <div>
                <Button disabled={isPending} onClick={handleSingInWithPasswordClick} className="w-full flex flex-col gap-2">로그인</Button>
                <Button disabled={isPending} onClick={handleSignInWithGitHubClick} className="w-full" variant={"outline"}>
                    <img src={githubLogo} className="h-4 w-4"/>
                    git hub로그인
                </Button>
            </div>
            <div className="flex flex-col gap-2">
                <Link className="text-muted-foreground hover:underline" to={"/sing-up"}>아이디가 없다면 회원가입</Link>
                <Link className="text-muted-foreground hover:underline" to={"/forget-password"}>비밀번호를 잊으셨나요?</Link>
            </div>
        </div>
    )
}