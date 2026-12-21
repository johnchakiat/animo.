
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
        icon: ShieldCheck,
        title: "Professionals\nyou can trust",
        description:
            "Discover pet-care providers with transparent information to help you make confident decisions.",
        accent: "#DDF3E9",
        iconColor: "#087F76",
        image:
            "https://images.unsplash.com/photo-1552053831-71594a27632d?w=1000&auto=format&fit=crop&q=90",
        imageAlt: "Happy golden retriever",
    },
    {
        icon: CalendarCheck,
        title: "Less searching,\nmore caring",
        description:
            "Find the services your pet needs and arrange appointments without the unnecessary hassle.",
        accent: "#FFF0CD",
        iconColor: "#A87526",
        image:
            "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000&auto=format&fit=crop&q=90",
        imageAlt: "Relaxed tabby cat",
    },
    {
        icon: Heart,
        title: "Your pet\ncomes first",
        description:
            "Every decision starts with what matters most: your pet's comfort, happiness and wellbeing.",
        accent: "#FCE6E8",
        iconColor: "#D45F73",
        image:
            "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=1000&auto=format&fit=crop&q=90",
        imageAlt: "Adorable rabbit",
    },
    {
        icon: Search,
        title: "Everything\nin one place",
        description:
            "Explore veterinary care, grooming and daycare without jumping between different platforms.",
        accent: "#EEE9FF",
        iconColor: "#7163B9",
        image:
            "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1000&auto=format&fit=crop&q=90",
        imageAlt: "Friendly dog looking at the camera",
    },
];

const pawPrints = [
    { top: "5%", left: "5%", size: 46, rotate: -22 },
    { top: "17%", right: "5%", size: 58, rotate: 18 },
    { top: "35%", left: "2%", size: 38, rotate: 25 },
    { top: "48%", right: "3%", size: 48, rotate: -18 },
    { top: "64%", left: "7%", size: 54, rotate: 15 },
    { top: "78%", right: "8%", size: 40, rotate: 30 },
    { top: "91%", left: "45%", size: 45, rotate: -12 },
    { top: "25%", left: "48%", size: 32, rotate: 20 },
    { top: "57%", left: "49%", size: 35, rotate: -25 },
    { top: "84%", left: "88%", size: 50, rotate: 15 },
];

function SolidPaw({
    size,
    rotate,
}: {
    size: number;
    rotate: number;
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="currentColor"
            style={{ transform: `rotate(${rotate}deg)` }}
            aria-hidden="true"
        >
            <ellipse cx="13" cy="24" rx="7" ry="9" />
            <ellipse cx="28" cy="13" rx="7" ry="9" />
            <ellipse cx="44" cy="15" rx="7" ry="9" />
            <ellipse cx="54" cy="29" rx="7" ry="9" />
            <path d="M32 27C22 27 12 40 14 49C16 59 25 56 32 53C39 56 48 59 50 49C52 40 42 27 32 27Z" />
        </svg>
    );
}

export default function WhyChoose() {
    return (
        <section
            id="why-animo"
            className="relative isolate overflow-hidden bg-[#FAFCFA] py-24 sm:py-28 lg:py-32"
        >
            {/* Soft solid paw-print background */}
            <div
                className="pointer-events-none absolute inset-0 z-0 select-none"
                aria-hidden="true"
            >
                {pawPrints.map((paw, index) => (
                    <div
                        key={index}
                        className="absolute text-[#8CCDB5]"
                        style={{
                            top: paw.top,
                            left: "left" in paw ? paw.left : undefined,
                            right: "right" in paw ? paw.right : undefined,
                            opacity: 0.15,
                        }}
                    >
                        <SolidPaw
                            size={paw.size}
                            rotate={paw.rotate}
                        />
                    </div>
                ))}
            </div>

            <div className="animo-container relative z-10">

                {/* Section heading */}
                <div className="mb-16 grid gap-8 lg:grid-cols-[1.1fr_0.7fr] lg:items-end lg:gap-16">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#DDF5EE] px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#087F76]">
                            <Sparkles size={15} />
                            The Animo difference
                        </div>

                        <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.13] tracking-tight text-[#183C3A] sm:text-5xl lg:text-6xl">
                            Because your best friend deserves
                            <span className="text-[#079E91]">
                                {" "}the best.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-base leading-8 text-[#718581] sm:text-lg lg:ml-auto">
                        Pet care should never feel like a chore.
                        Animo makes finding the right people and
                        services easier, so you can focus on what
                        really matters: giving your pet a happy,
                        healthy life.
                    </p>
                </div>

                {/* Benefit cards */}
                <div className="grid gap-6 md:grid-cols-2">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;

                        return (
                            <article
                                key={benefit.title}
                                className="group relative isolate min-h-[390px] overflow-hidden rounded-[34px] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#183C3A]/10 sm:min-h-[410px]"
                                style={{
                                    backgroundColor: benefit.accent,
                                }}
                            >
                                <div className="absolute inset-y-0 right-0 w-[62%] overflow-hidden">
                                    <img
                                        src={benefit.image}
                                        alt={benefit.imageAlt}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>

                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background: `linear-gradient(90deg,
                                            ${benefit.accent} 0%,
                                            ${benefit.accent} 30%,
                                            ${benefit.accent}F5 42%,
                                            ${benefit.accent}C9 52%,
                                            ${benefit.accent}55 66%,
                                            transparent 85%)`,
                                    }}
                                />

                                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/40" />
                                <div className="absolute -bottom-24 right-[25%] h-56 w-56 rounded-full bg-white/30 blur-2xl" />

                                <div className="relative z-10 flex min-h-[390px] max-w-[65%] flex-col p-8 sm:min-h-[410px] sm:p-10">
                                    <div className="mb-9 flex h-16 w-16 items-center justify-center rounded-[22px] bg-white/85 shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                                        <Icon
                                            size={29}
                                            strokeWidth={2}
                                            style={{ color: benefit.iconColor }}
                                        />
                                    </div>

                                    <h3 className="whitespace-pre-line text-[27px] font-extrabold leading-[1.12] tracking-tight text-[#183C3A] sm:text-[32px] lg:text-[34px]">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-5 max-w-[290px] text-sm leading-7 text-[#38534D] sm:text-[15px] sm:leading-8">
                                        {benefit.description}
                                    </p>

                                    <div className="mt-auto pt-7">
                                        <div
                                            className="h-1 w-14 rounded-full transition-all duration-500 group-hover:w-24"
                                            style={{
                                                backgroundColor: benefit.iconColor,
                                                opacity: 0.55,
                                            }}
                                        />
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Closing CTA */}
                <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-[28px] bg-[#123D36] px-7 py-9 sm:flex-row sm:px-10 sm:py-10">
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
