// /components/text-content.tsx

import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function TextContent() {
    return (
    <div className="mt-8 flex flex-col items-center text-center w-full space-y-6">
        <div className="bg-white flex border rounded-lg px-4 py-2 items-center gap-4">
            <Button size="lg">
                New Update
            </Button>
            <p className="text-sm text-[#8e9baf]">
                Check out the newest features 
            </p>
        </div>
        <h1 className="text-5xl font-semibold text-[#444f60] mt-4">
            Get Into Business 
        </h1>
        <p className="text-[#8e9baf] leading-[1.6] mt-4 text-lg text-center md:text-left">
            Take control of your business by deploying an all in one business data monitoring solution.
        </p>
        <form className="flex flex-col md:flex-row items-center justify-between mt-4 px-2 py-1 w-full gap-2 md:gap-0 md:bg-white rounded-full md:border">
            <Input 
                type="email" 
                placeholder="Your email address" 
                className="border rounded-full md:focus-visible:border-0
                md:border-0 md:dark:bg-transparent md:shadow-none 
                md:focus-visible:ring-0 md:focus-visible:ring-offset-0 
                md:focus-visible:ring-offset-transparent
                focus-visible:border-0
                "
            />
            <Button
                className="w-full md:w-fit"
                variant="default"
                size="lg"            >
                Sign Up
            </Button>
        </form>
    </div>
    );
}




//Read, and point out errors:







