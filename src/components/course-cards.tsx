import { useRef, useState } from "react";
import { UserIcon, ClockIcon, IndianRupeeIcon, ShoppingCartIcon, ArrowRightIcon, ArrowLeftIcon } from "lucide-react";
import CardImg from "../assets/subject3.png";
import { Badge } from "./badge";
import { Avatar } from "./avatar";

export const CourseCard = ({ showButton, setShowButton, showLeftButton, setShowLeftButton, type }: {showButton: boolean; setShowButton: (val: boolean) => void; showLeftButton: boolean; setShowLeftButton: (val: boolean) => void; type?: string}) => {

    const flexRef = useRef<HTMLDivElement>(null);

    const handleScrollLeft = () => {

        const e = flexRef.current;

        if (!e) return;

        if (e.scrollWidth > e.clientWidth) return;


    }

    const handleScrollRight = () => {

        const e = flexRef.current;

        if (!e) return;

        
    }

    return (
        <div ref={flexRef} className="relative flex gap-12 items-center mt-16"
        onMouseEnter={
            e => {
                e.preventDefault();

                const elem = flexRef.current

                if (!elem) return;

                if (elem.scrollWidth <= elem.clientWidth) return

                if (elem.scrollLeft + elem.clientWidth < elem.scrollWidth) setShowButton(true);
            }
        }
        
        onMouseLeave={
            e => {

                e.preventDefault();

                setShowButton(false);
            }
        }>
        

        <button 
        style={{ opacity: !showButton ? "0%" : "100%", scale: !showButton ? "0%" : "100%"}}
        className="absolute top-[50%] -right-30 p-4 bg-background rounded-full cursor-pointer z-40
        transition-all duration-500 hover:scale-110 hover:brightness-90 hover:translate-x-2"
        onClick={handleScrollRight}>
            <ArrowRightIcon className="text-foreground"/>
        </button>

        <button 
        style={{ opacity: !showLeftButton ? "0%" : "100%", scale: !showLeftButton ? "0%" : "100%"}}
        className="absolute top-[50%] -left-30 p-4 bg-background rounded-full cursor-pointer z-40
        transition-all duration-500 hover:scale-110 hover:brightness-90 hover:translate-x-2"
        onClick={handleScrollLeft}>
            <ArrowLeftIcon className="text-foreground"/>
        </button>

        

        
        {range(0, 6, 1).map(( index ) => {
            return (
        <div 
        key={index}
        className={`relative perspective-250 z-20 ${!type ? "max-w-xs" : "max-w-2xl"} w-full flex-shrink-0`}>
            { index === 0 && (
            <>
                <div className="absolute bg-orange-400 -top-2 ml-4 px-2 py-1 rounded-b-lg rounded-tl-lg text-sm z-20">
                    <p className="text-background">Selling Fast</p>
                </div>
                <div className="absolute bg-orange-700 left-[6px] ml-4 -top-1 px-2 py-1 z-[-10] rounded-b-lg rounded-tl-lg text-sm transform rotate-x-45 -rotate-z-15 [transform-style: preserve-3d]">
                    <p className="text-background">Selling Fast</p>
                </div>
            </>
            )}
            <div className="absolute -top-4 right-2">
                <p className="text-gray-500 text-xs">⭐ 4.9 | 200+ learners</p>
            </div>
            <div className={`relative flex ${!type ? "flex-col" : ""} gap-4 bg-background border border-gray-300 rounded-2xl p-4 w-full
            hover:border-purple-300 hover:shadow-md shadow-purple-300 cursor-pointer transition-all duration-300 perspective-250 z-00`}>
                <div 
                    style={{width: `${type ? "32rem" : "100%"}`, height:`14rem`, backgroundImage: `url(${CardImg})`}}
                    className={`relative rounded-2xl
                    bg-no-repeat bg-cover bg-center z-0 seclect-none`} />
                
                <div className="flex flex-col items-start justify-center w-full gap-4">
                    <div className="flex items-center justify-start w-full gap-2">
                        <Badge type="language" >
                            English
                        </Badge>
                        <Badge type="difficulty">
                            Intermediate
                        </Badge>
                        <Badge type="class">
                            4 Classes
                        </Badge>
                    </div>
                    <h1 className="font-medium line-clamp-2">
                        Summer robotics camp: fun projects with auto arduino, Tinkering cad coding and 3D printing
                    </h1>
                    <div className="flex items-center gap-2">
                        <Avatar src={CardImg} size={6}/>
                        <p className="text-foreground text-xs"><span className="text-gray-400">By:</span> Daniel James</p>
                    </div>
                    <div className="flex items-center justify-between w-full">
                        <div className="flex gap-1 items-center">
                            <p className="inline-flex gap-1 text-xs text-foreground font-medium items-center border-r border-gray-400 pr-1">
                                <UserIcon className="w-4 h-4 text-gray-400"/>
                                7 - 10 years
                            </p>
                            <p className="inline-flex gap-1 text-xs text-foreground font-medium items-center border-r border-gray-400 pr-1">
                                <ClockIcon className="w-4 h-4 text-gray-400"/>
                                45
                            </p>
                            <p className="inline-flex gap-1 text-xs text-foreground font-medium items-center border-r border-gray-400 pr-1">
                                <IndianRupeeIcon className="w-4 h-4 text-gray-400"/>
                                299
                            </p>
                        </div>
                        <button className="p-1 bg-slate-200 rounded-full cursor-pointer hover:bg-black hover:text-white transition-all duration-700">
                            <ShoppingCartIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>)})}
    </div>
    )
}

const range = (start: number, end: number, step: number): number[] => {

    const values: number[] = [];

    for (let i = start; i < end; i += step) {
        values.push(i);
    }

    return values
}