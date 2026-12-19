
import {
    ShieldCheck,
    CalendarCheck,
    Heart,
    Search,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";
import Link from "next/link";

const benefits = [
    {
        number: "01",
        icon: ShieldCheck,
        title: "Professionals you can trust",
        description:
            "Discover pet-care providers with transparent information to help you make confident decisions.",
        accent: "bg-[#DDF5EE]",
    },
    {
        number: "02",
        icon: CalendarCheck,
        title: "Less searching, more caring",
        description:
            "Find the services your pet needs and arrange appointments without the unnecessary hassle.",
        accent: "bg-[#FFF0CD]",
    },
    {
        number: "03",
        icon: Heart,
        title: "Your pet comes first",
        description:
            "Every decision starts with what matters most: your pet's comfort, happiness and wellbeing.",
        accent: "bg-[#FCE6E5]",
    },
    {
        number: "04",
        icon: Search,
        title: "Everything in one place",
        description:
            "Explore veterinary care, grooming and daycare without jumping between different platforms.",
        accent: "bg-[#E9E9FF]",
    },
];

export default function WhyChoose() {
    return (
        <section
            id="why-animo"
            className="relative overflow-hidden bg-[#F5FAF7] py-24 sm:py-28 lg:py-32"
        >
            <div className="animo-container">

                {/* Section heading */}
                <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-16">

                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#DDF5EE] px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#087F76]">
                            <Sparkles size={15} />
                            The Animo difference
                        </div>

                        <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.13] tracking-tight text-[#183C3A] sm:text-5xl lg:text-6xl">
                            Because your best friend deserves
                            <span className="text-[#079E91]"> the best.</span>
                        </h2>
                    </div>

                    <div className="max-w-lg lg:ml-auto">
                        <p className="text-base leading-8 text-[#718581] sm:text-lg">
                            Pet care should never feel like a chore.
                            Animo makes finding the right people and
                            services easier, so you can focus on what
                            really matters: giving your pet a happy,
                            healthy life.
                        </p>
                    </div>
                </div>

                {/* Benefits grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;

                        return (
                            <article
                                key={benefit.number}
                                className="group relative overflow-hidden rounded-[26px] border border-[#E4EEE8] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8DFD0] hover:shadow-xl hover:shadow-[#183C3A]/[0.06] sm:p-9"
                            >
                                <div className="mb-9 flex items-center justify-between">
                                    <div
                                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${benefit.accent} text-[#087F76] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110`}
                                    >
                                        <Icon size={25} strokeWidth={2} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-[#B5C7BE]">
                                        {benefit.number}
                                    </span>
                                </div>

                                <h3 className="max-w-sm text-xl font-extrabold tracking-tight text-[#183C3A] sm:text-2xl">
                                    {benefit.title}
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-7 text-[#718581] sm:text-base">
                                    {benefit.description}
                                </p>

                                <div className="absolute -bottom-12 -right-10 h-32 w-32 rounded-full bg-[#EAF7F1] opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-70" />
                            </article>
                        );
                    })}
                </div>

                {/* Closing CTA */}
                <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-[26px] bg-[#123D36] px-7 py-9 sm:flex-row sm:px-10">
                    <div>
                        <p className="text-xl font-bold text-white sm:text-2xl">
                            Ready to make pet care easier?
                        </p>
                        <p className="mt-2 text-sm leading-6 text-white/65">
                            Find the care your furry friend deserves.
                        </p>
                    </div>

                    <Link
                        href="#services"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#75E3CB] px-6 py-3.5 text-sm font-bold text-[#123D36] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                    >
                        Explore services
                        <ArrowUpRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}
