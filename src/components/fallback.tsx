import { TriangleAlert } from "lucide-react";

export default function FallBack(){

    return(
        <div>
            <TriangleAlert className="h-6 w-6 text-muted-foreground flex flex-col items-center justify-center gap-2"/>
            <div>오류가 발생 하였습니다.</div>
        </div>
    )
}