
import Link from "next/link";
import { PawPrint, ArrowUpRight, Heart } from "lucide-react";

const exploreLinks = [
    { label: "Home", href: "#home" },
    { label: "About Animo", href: "#about" },
    { label: "Why Animo?", href: "#why-animo" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
];

const serviceLinks = [
    "Veterinary Care",
    "Pet Grooming",
    "Pet Daycare",
];

export default function Footer() {
    return (
        <footer
            id="contact"
            className="bg-[#0D3029] text-white"
        >
            <div className="animo-container">

                {/* Main footer */}
                <div className="grid gap-12 border-b border-white/10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:gap-20 lg:py-20">

                    {/* Brand */}
                    <div className="max-w-sm">
                        <Link
                            href="#home"
                            aria-label="Animo home"
                            className="inline-flex items-center gap-3"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF5EE] text-[#08766F]">
                                <PawPrint size={27} strokeWidth={2.2} />
                            </div>

                            <span className="text-3xl font-extrabold tracking-tight">
                                animo<span className="text-[#75E3CB]">.</span>
                            </span>
                        </Link>

                        <p className="mt-6 text-sm leading-7 text-white/60">
                            Making pet care simpler, easier and more
                            accessible. Because your furry family members
                            deserve the very best.
                        </p>

                        <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#75E3CB]">
                            Made with
                            <Heart size={15} fill="currentColor" />
                            for every little paw.
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="mb-6 text-sm font-extrabold uppercase tracking-[1.8px] text-[#75E3CB]">
                            Explore
                        </h3>

                        <ul className="space-y-4">
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors duration-200 hover:text-white"
                                    >
                                        {link.label}
                                        <ArrowUpRight
                                            size={14}
                                            className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services and contact */}
                    <div>
                        <h3 className="mb-6 text-sm font-extrabold uppercase tracking-[1.8px] text-[#75E3CB]">
                            Our services
                        </h3>

                        <ul className="space-y-4">
                            {serviceLinks.map((service) => (
                                <li key={service}>
                                    <Link
                                        href="#services"
                                        className="text-sm text-white/65 transition-colors duration-200 hover:text-white"
                                    >
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href="#get-started"
                            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[#75E3CB] hover:bg-[#75E3CB] hover:text-[#123D36]"
                        >
                            Get started
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-white/45">
                        © 2026 Animo. All rights reserved.
                    </p>

                    <Link
                        href="#home"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-white/55 transition-colors hover:text-[#75E3CB]"
                    >
                        Back to top
                        <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
