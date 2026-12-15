import Button from "@/components/ui/button"
import { useRef } from "react"

const currentLocation = ['Hero', 'Pricing', 'FAQ', 'Assessment']
export function PageNavigation() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const scrollToSection = () => {
        sectionRef.current?.scrollIntoView({ behavior: "smooth"});
    };
}
export default function Navbar(current) {
    return (
        <div className={"bg-blue-100 max-w-1100 margin-3 px-3 py-3 sticky top-0 flex items-center justify-between"}>
            <h1 className={"font-bold"}>Equis Consulting</h1>
            <div className={"flex justify-between items-center min-w-2/5"}>
                <a href="#home">Home</a>
                <a href="#quiz">Quiz</a>
                <a href="#pricing">Pricing</a>
                <a href="#faq">FAQ's</a>
            </div>
            <a className={"font-bold"} href="#contact">Contact</a>
        </div>
    )
}