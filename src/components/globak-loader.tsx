import logo from "@/assets/logo.png";
export default function GlobalLoader(){
    return <div className="bg-muted h-[100vh] w-[100vw] flex flex-col items-center justify-center">
        <div className="flex items-center gap-4 mb-15 animate-bounce">
            <img src={logo} alt="한입로그" className="w-10"/>
            <div className="text-2xl font-bold">한입 로그</div>
        </div>
    </div>
}