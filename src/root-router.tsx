import { Navigate, Route, Routes } from "react-router";
import SingInPage from "@/pages/sign-in-page";
import SingUpPage from "@/pages/sign-up-page";
import IndexPage from "@/pages/index-page";
import PostDetailPage from "@/pages/post-detail-page";
import ProfileDetailPage from "@/pages/profile-detaile-page";
import ResetPasswordPage from "@/pages/reset-password-page";
import GlobalLayout from "./components/layout/global-layout";
import GuestOnlyLayout from "./components/layout/guest-only-layout";
import MemberOnlyLayout from "./components/layout/member-only-layout";
import ForgetPasswordPage from "./pages/forget-password-page";


export default function RootRoute(){
    return(
        <Routes>
            <Route element={<GlobalLayout/>}>
                <Route element={<GuestOnlyLayout/>}>
                    <Route path="/sign-in" element={<SingInPage/>}/>
                    <Route path="/sign-up" element={<SingUpPage/>}/>                    
                    <Route path="/forget-password" element={<ForgetPasswordPage/>}/>                    
                </Route>
                <Route element={<MemberOnlyLayout/>}>
                    <Route path="/post/:postId" element={<PostDetailPage/>}/>
                    <Route path="/profile/:userId" element={<ProfileDetailPage/>}/>
                    <Route path="/reset-password" element={<ResetPasswordPage/>}/>
                    <Route path="/" element={<IndexPage/>}/>                    
                </Route>
                <Route path="*" element={<Navigate to={"/"}/>}/>
            </Route>
        </Routes>
    );

}