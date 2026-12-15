"use client";
import {useEffect, useState} from "react";
// import {consultant} from "@/types/usermode";
import Navbar from "@/components/ui/navbar";
import Hero from "@/components/structure/hero";
import Button from "@/components/ui/button";
import BasicGrid from "@/components/structure/grid";


export default function Homepage() {

    // User State
    const [mode, setMode] = useState<mode | null>(null)
    const x = 0;

    return (
    <div className={"bg-gray-100 min-h-screen"}>
        <Navbar />
        <div className={"max-w-6xl mx-auto px-4 flex flex-col gap-12"}>
        <section id={"home"}>
            <BasicGrid />
            <Hero />
        </section>
        <section id={"quiz"}>
            <h1>Hello World</h1>
        </section>
        <section id={"pricing"}>
        </section>
        <section id={"faqs"}></section>
        </div>
    </div>
    )
}