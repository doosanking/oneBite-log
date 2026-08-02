import { Link, Outlet } from "react-router";
import logo from "@/assets/logo.png";
import defaultAvatar from "@/assets/default-avatar.png";
import { SunIcon } from "lucide-react";
import ProfileButton from "./header/profile-button";
import ThemeButton from "./header/theme-button";
export default function GlobalLayout(){

    return(
        <div className="min-h-[100vh] flex flex-col">
            <header className="h-15 border-b">
                <div className="flex justify-between h-full">
                    <Link to={"/"} className="flex items-center gap-2 max-w-175 w-full m-auto px-4">
                        <img className="h-5" src={logo} alt="한입 로그의 로고"/>
                        <div className="font-bold">
                            한입로그
                        </div>
                    </Link>
                    <div className="flex items-center gap-5">
                        <ThemeButton/>
                        <ProfileButton/>                         
                    </div>
                </div>
            </header>
            <main className="flex-1 m-auto max-w-175 w-full px-4 py-6 border-x">
                <Outlet/>
            </main>
            <footer className="border-t py-10 text-center text-muted-foreground">
                @doo@doo.com
            </footer>
        </div>
    )
}