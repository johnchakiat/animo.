
import {
    ShieldCheck,
    Heart,
    CalendarCheck,
    ArrowUpRight,
    PawPrint,
    Sparkles,
    Star,
} from "lucide-react";
import Link from "next/link";

const features = [
    {
        icon: ShieldCheck,
        number: "01",
        title: "Care you can trust",
        description:
            "Discover reliable professionals who put your pet's wellbeing first.",
        color: "bg-[#E5F6EF]",
    },
    {
        icon: CalendarCheck,
        number: "02",
        title: "Easy as a walk in the park",
        description:
            "Find and book the services your furry friend needs, all in one place.",
        color: "bg-[#FFF3D5]",
    },
    {
        icon: Heart,
        number: "03",
        title: "Made for the love of pets",
        description:
            "A simpler way to make sure your best friend gets the care they deserve.",
        color: "bg-[#FCE8E8]",
    },
];

export default function Discover() {
    return (
        <section
            id="about"
            className="scroll-mt-28 overflow-hidden bg-white py-24 sm:scroll-mt-32 sm:py-28 lg:scroll-mt-36 lg:py-32"
        >
            <div className="animo-container">

                {/* Introduction */}
                <div className="mb-14 grid items-end gap-7 lg:mb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E5F6EF] px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#087F76]">
                            <PawPrint size={15} />
                            A little more about Animo
                        </div>

                        <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.13] tracking-tight text-[#183C3A] sm:text-5xl lg:text-6xl">
                            Big love.
                            <span className="relative ml-2 inline-block text-[#079E91]">
                                Little paws.
                                <svg
                                    className="absolute -bottom-2 left-0 w-full"
                                    viewBox="0 0 220 12"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M3 8C55 1 145 1 217 7"
                                        stroke="#F5C75E"
                                        strokeWidth="5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                            <br />
                            <span className="mt-2 block">
                                All in one place.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-lg pb-1 lg:ml-auto">
                        <p className="text-base leading-8 text-[#718581] sm:text-lg">
                            Your pet makes every day a little brighter.
                            Finding the right care for them should be just
                            as easy. Animo brings veterinary care, grooming
                            and daycare together, so you can spend less time
                            searching and more time making memories.
                        </p>

                        <Link
                            href="#services"
                            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#087F76] transition-colors hover:text-[#183C3A]"
                        >
                            Get to know our services
                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </div>
                </div>

                {/* Main photography */}
                <div className="relative">

                    {/* Yellow decorative shape */}
                    <div className="absolute -right-5 -top-5 z-0 h-24 w-24 rounded-full bg-[#FFE6A5] sm:-right-7 sm:-top-7 sm:h-32 sm:w-32" />

                    {/* Main image */}
                    <div className="group relative z-10 h-[360px] overflow-hidden rounded-[28px] bg-[#E5F6EF] sm:h-[470px] lg:h-[530px]">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                            style={{
                                backgroundImage:
                                    "url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1800&q=90')",
                            }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-[#102F2B]/65 via-[#102F2B]/20 to-transparent" />

                        <div className="absolute bottom-8 left-7 max-w-md sm:bottom-12 sm:left-12">
                            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                                <Sparkles size={14} className="text-[#FFE6A5]" />
                                For the ones who make life better
                            </span>

                            <h3 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                                Their happiness.
                                <br />
                                Our priority.
                            </h3>
                        </div>
                    </div>

                    {/* Playful sticker */}
                    <div className="absolute -bottom-8 right-5 z-20 flex h-28 w-28 rotate-[9deg] flex-col items-center justify-center rounded-full border-[5px] border-white bg-[#F8D878] text-center shadow-lg shadow-[#183C3A]/10 sm:-bottom-10 sm:right-12 sm:h-36 sm:w-36">
                        <PawPrint size={25} className="mb-1 text-[#183C3A]" />
                        <span className="text-xs font-extrabold leading-tight text-[#183C3A] sm:text-sm">
                            All paws
                            <br />
                            welcome!
                        </span>
                    </div>

                    {/* Small decorative sparkle */}
                    <div className="absolute -left-4 bottom-12 z-20 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#079E91] text-white shadow-md sm:-left-6 sm:h-16 sm:w-16">
                        <Star size={23} fill="currentColor" />
                    </div>
                </div>

                {/* Benefits */}
                <div className="mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.number}
                                className="group relative border-t border-[#E4EEE9] pt-7 transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} text-[#087F76] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110`}>
                                        <Icon size={25} />
                                    </div>

                                    <span className="text-xs font-bold tracking-widest text-[#A8BDB3]">
                                        {feature.number}
                                    </span>
                                </div>

                                <h4 className="text-lg font-extrabold text-[#183C3A]">
                                    {feature.title}
                                </h4>

                                <p className="mt-3 max-w-sm text-sm leading-7 text-[#718581]">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Closing line */}
                <div className="mt-20 flex flex-col items-center justify-center gap-4 border-t border-[#E4EEE9] pt-10 text-center sm:flex-row">
                    <PawPrint size={21} className="text-[#079E91]" />

                    <p className="text-sm font-semibold text-[#183C3A]">
                        Because they're not just pets. They're family.
                    </p>

                    <PawPrint size={21} className="rotate-[-20deg] text-[#F0C45E]" />
                </div>
            </div>
        </section>
    );
}
