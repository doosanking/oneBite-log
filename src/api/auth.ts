import {supabase} from "@/lib/supabase";
import type { Provider } from "@supabase/supabase-js";
export async function SignUp({
    email, password
}:{
    email:string;
    password:string;
}){
    const {data, error} = await supabase.auth.signUp({
        email,
        password,
    });

    if(error) throw error;

    return data;
}


export async function signInwithPassword({
    email,
    password
}:
{
    email:string;
    password:string;
}){
    const {data, error} = await supabase.auth.signInWithPassword({
        email, password
    });

    if(error) throw error;


    return data;
}


export async function signInWithOnAuth(provider:Provider){
    const {data, error} = await supabase.auth.signInWithOAuth({
        provider,
    });

    if(error) throw error;
    return data;
}

export async function requestPasswordResetEmail(
    email:string
){
    const {data,error} = await supabase.auth.resetPasswordForEmail(email,{
        redirectTo:`${import.meta.env.VITE_PUBLIC_URL}/reset-password`,
    })
    if(error) throw error;
    return data;
}

export async function updatePassword(password:string){
    const {data,error} = await supabase.auth.updateUser({
        password,
    });

    if(error) throw error;
    return data;
}

export async function singOut(){
    const {error} = await supabase.auth.signOut();

    if(error){
        await supabase.auth.signOut({
            scope:"local",
        })
    }
}