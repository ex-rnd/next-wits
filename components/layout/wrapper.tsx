import { BaseProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function Wrapper({children, className}: BaseProps){
    return <div className={cn("max-w-7xl mx-auto px-4", className)}>
        {children}
    </div>
}