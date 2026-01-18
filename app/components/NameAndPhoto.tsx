"use client";

import Image from "next/image";
import Handles from "./Handles";
import profilePic from "@/public/Ocean_view.jpg";

export default function NameAndPhoto() {
    return (
        <div className="w-full max-w-5xl mx-auto p-4 md:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-2xl p-6 md:p-10 shadow-2xl">

                {/* Left Column: Text Content */}
                <div className="flex flex-col gap-4 text-left">
                    <div className="space-y-1">
                        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                            Rishi Sundaram
                        </h1>
                        <p className="text-lg md:text-xl font-medium text-emerald-200/80">
                            Software Engineer II @ Grange Insurance
                        </p>
                    </div>

                    <div className="h-1 w-16 bg-emerald-500/50 rounded-full"></div>

                    <p className="text-base text-zinc-300 leading-relaxed max-w-lg">
                        My Bio and Background lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti et quia labore officiis eaque, hic, perferendis sint illum aspernatur nisi veniam eligendi fugiat laborum rem facere corrupti consequuntur quo sequi!
                    </p>

                    <div className="flex gap-3 pt-2">
                        <Handles />
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className="flex justify-center items-center w-full relative group">
                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-emerald-500/30 shadow-[0_0_40px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_60px_rgba(16,185,129,0.3)] transition-all duration-500">
                        <Image
                            src={profilePic}
                            alt="Rishi Sundaram"
                            fill
                            className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700 ease-in-out"
                        />
                        {/* Overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none"></div>
                    </div>
                </div>

            </div>
        </div>
    )
}