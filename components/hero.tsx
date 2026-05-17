// /components/hero.tsx

import ImageComposition from "./image-composition";
import Wrapper from "./layout/wrapper";
import TextContent from "./text-content";


export default function Hero() {
    return (
        <div className="w-full min-h-screen flex items-center">
            <Wrapper className="flex flex-col justify-center items-center w-full gap-12">
                <TextContent/>
                <ImageComposition/>
            </Wrapper>
        </div>
    );
}

//Read, and point out errors:

