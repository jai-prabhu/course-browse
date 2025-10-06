import { type ReactNode, type FC } from "react";

const types = {

    language: "border-blue-400 bg-blue-100",

    difficulty: "border-pink-400 bg-pink-100",

    class: "border-yellow-400 bg-yellow-100",
    
    default: "border-transparent bg-slate-200"
}

type keys = keyof typeof types;

interface BadgeProps {

    type?: keys;
    children: ReactNode;
    className?: string
}


export const Badge: FC<BadgeProps> = (data: BadgeProps) => {

    

    return (
        <span className={`px-2 text-xs border rounded-full ${ types[data.type ?? "language"] }`}>
            { data.children }
        </span>
    );
}