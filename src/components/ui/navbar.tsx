import Button from "@/components/ui/button/button"

const links = [
    { section: "Hero", id: "home", label: "Home" },
    { section: "Assessment", id: "quiz", label: "Quiz" },
    { section: "Pricing", id: "pricing", label: "Pricing" },
    { section: "FAQ", id: "faq", label: "FAQs" },
] as const;

type Section = (typeof links)[number]["section"];

interface NavbarProps {
    current?: Section;
}

export default function Navbar({ current }: NavbarProps) {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between bg-slate-100/80 px-4 py-3 text-2xl backdrop-blur-xs">
            <h1 className="font-bold">Equis Consulting</h1>

            <div className="hidden min-w-[40%] items-center justify-between gap-4 md:flex">
                {links.map(({ section, id, label }) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(id);
                        }}
                        className={current === section ? "font-semibold text-blue-600" : ""}
                    >
                        {label}
                    </a>
                ))}
            </div>

            <Button asChild variant="ghost" className="font-bold">
                <a href="#contact">Contact</a>
            </Button>
        </nav>
    );
}