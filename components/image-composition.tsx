// /components/image-composition.tsx

import Image from "next/image";

export default function ImageComposition() {
    return (
        <div className="mt-20 flex gap-10 justify-center">
            <div className="rounded-full overflow-hidden p-2 h-full">
                <Image 
                className="w-full h-full object-cover"
                src="/thin-1.jpg"
                alt="hero"
                width={800}
                height={1000}
                /> 
            </div>
            <div className="rounded-full overflow-hidden p-2 h-full scale-[1.4]">
                <Image 
                className="w-full h-full object-cover"
                src="/thin-2.jpg"
                alt="hero"
                width={800}
                height={1000}
                /> 
            </div>
            <div className="rounded-full overflow-hidden p-2 h-full">
                <Image 
                className="w-full h-full object-cover"
                src="/thin-3.jpg"
                alt="hero"
                width={800}
                height={1000}
                /> 
            </div>
        </div>
    );

}


//Read, and point out errors:

