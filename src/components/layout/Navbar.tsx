
"use client";

import { useEffect, useRef, useState } from "react";
import { PawPrint, ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

function hasGreenBackground(section: HTMLElement) {
    // Services uses a layered gradient background.
    if (section.id === "services") return true;

    const styles = window.getComputedStyle(section);
    const background = styles.backgroundColor;

    const rgb = background.match(
        /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/
    );

    if (rgb) {
        const red = Number(rgb[1]);
        const green = Number(rgb[2]);
        const blue = Number(rgb[3]);

        if (
            green > red * 1.2 &&
            green > blue * 0.95 &&
            green - red > 15
        ) {
            return true;
        }
    }

    // Also recognise green gradient backgrounds.
    const gradientColors = styles.backgroundImage.matchAll(
        /rgb\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)\s*\)/g
    );

    for (const color of gradientColors) {
        const red = Number(color[1]);
        const green = Number(color[2]);
        const blue = Number(color[3]);

        if (
            green > red * 1.2 &&
            green > blue * 0.95 &&
            green - red > 15
        ) {
            return true;
        }
    }

    return false;
}

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const [navMode, setNavMode] = useState<
        "top" | "floating" | "solid"
    >("top");

    const headerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const hero = document.getElementById("home");

        if (!hero) return;

        const handleScroll = () => {
            const navbarHeight =
                headerRef.current?.getBoundingClientRect().height ?? 96;

            const heroBottom = hero.getBoundingClientRect().bottom;
            const scrollPosition = window.scrollY;

            // Hero: transparent at the top, floating while scrolling.
            if (heroBottom > navbarHeight) {
                setNavMode(scrollPosition > 10 ? "floating" : "top");
                return;
            }

            // Identify the section currently underneath the navbar.
            const sections = document.querySelectorAll<HTMLElement>("section");

            let currentSection: HTMLElement | null = null;

            for (const section of sections) {
                const rect = section.getBoundingClientRect();

                if (
                    rect.top <= navbarHeight + 8 &&
                    rect.bottom > navbarHeight + 8
                ) {
                    currentSection = section;
                    break;
                }
            }

            // Green backgrounds: floating bubble navbar.
            if (
                currentSection &&
                hasGreenBackground(currentSection)
            ) {
                setNavMode("floating");
                return;
            }

            // White/light backgrounds: full-width solid navbar.
            setNavMode("solid");
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    const isTop = navMode === "top";
    const isFloating = navMode === "floating";
    const isSolid = navMode === "solid";

    return (
        <header
            ref={headerRef}
            className={`fixed inset-x-0 top-0 z-[1000] border-b transition-all duration-500 ease-in-out ${isSolid
                    ? "border-white/10 bg-[#123D36]/95 shadow-lg shadow-black/10 backdrop-blur-xl"
                    : "border-transparent bg-transparent shadow-none"
                }`}
        >
            <nav className="animo-container flex h-20 items-center justify-between lg:h-24">

                {/* Logo */}
                <a
                    href="#home"
                    aria-label="Animo home"
                    className={`group flex items-center gap-2.5 rounded-full border transition-all duration-500 ${isFloating
                            ? "border-white/20 bg-white/15 px-3 py-2 shadow-sm backdrop-blur-xl"
                            : "border-transparent bg-transparent px-0 py-0"
                        }`}
                >
                    <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-500 ${isSolid
                                ? "bg-[#DDF5EE] text-[#08766F]"
                                : "bg-white/15 text-white"
                            } ${isTop ? "backdrop-blur-md" : ""
                            } group-hover:rotate-[-8deg]`}
                    >
                        <PawPrint size={27} strokeWidth={2.2} />
                    </div>

                    <span className="pr-2 text-[28px] font-bold tracking-tight text-white">
                        animo<span className="text-[#75E3CB]">.</span>
                    </span>
                </a>

                {/* Desktop navigation */}
                <div
                    className={`hidden items-center gap-9 rounded-full border transition-all duration-500 md:flex ${isFloating
                            ? "border-white/20 bg-white/10 px-7 py-4 shadow-sm backdrop-blur-xl"
                            : "border-transparent bg-transparent px-0 py-0"
                        }`}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-semibold text-white/95 transition-colors duration-200 hover:text-[#75E3CB]"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Book Now */}
                <a
                    href="#services"
                    className="hidden items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#08766F] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DDF5EE] md:inline-flex"
                >
                    Book Now
                    <ArrowUpRight size={17} />
                </a>

                {/* Mobile menu */}
                <button
                    type="button"
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md md:hidden"
                >
                    {mobileOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </nav>

            {/* Mobile dropdown */}
            {mobileOpen && (
                <div className="mx-4 mb-4 rounded-2xl border border-white/10 bg-[#123D36]/98 p-5 shadow-2xl backdrop-blur-xl md:hidden">
                    <div className="flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                            >
                                {link.label}
                            </a>
                        ))}

                        <a
                            href="#services"
                            onClick={() => setMobileOpen(false)}
                            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-[#08766F]"
                        >
                            Book Now
                            <ArrowUpRight size={17} />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
