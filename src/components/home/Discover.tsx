
import {
    ShieldCheck,
    Heart,
    CalendarCheck,
    ArrowUpRight,
    PawPrint,
} from "lucide-react";
import Link from "next/link";

const features = [
    {
        icon: ShieldCheck,
        title: "Trusted professionals",
        description:
            "Find care providers with transparent information and ratings.",
    },
    {
        icon: CalendarCheck,
        title: "Effortless bookings",
        description:
            "Arrange appointments and services without unnecessary hassle.",
    },
    {
        icon: Heart,
        title: "Care that comes first",
        description:
            "Make informed decisions with your pet's comfort and wellbeing in mind.",
    },
];

export default function Discover() {
    return (
        <section
            id="about"
            className="scroll-mt-28 bg-[#FAFCFA] pt-32 pb-24 sm:scroll-mt-32 sm:pt-36 sm:pb-28 lg:scroll-mt-36 lg:pt-40 lg:pb-32"
        >
            <div className="animo-container">

                {/* Section introduction */}
                <div className="mb-16 text-center">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#DDF5EE] px-4 py-2 text-sm font-semibold text-[#08766F]">
                        <PawPrint size={16} />
                        Get to know Animo
                    </span>

                    <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-[#183C3A] sm:text-5xl lg:text-6xl">
                        Pet care should be
                        <span className="block text-[#079E91]">
                            simple. Safe. Stress-free.
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#718581] sm:text-lg">
                        Finding the right care for your pet shouldn't be complicated.
                        Animo brings trusted veterinary care, grooming and daycare
                        services together, making every step easier for pet parents.
                    </p>
                </div>

                {/* Main content */}
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

                    {/* Photography */}
                    <div className="relative">
                        <div
                            className="relative min-h-[380px] overflow-hidden rounded-[28px] bg-cover bg-center shadow-xl shadow-[#183C3A]/10 sm:min-h-[500px]"
                            style={{
                                backgroundImage:
                                    "url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=90')",
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[#102F2B]/45 via-transparent to-transparent" />
                        </div>

                        {/* Floating trust card */}
                        <div className="absolute -bottom-7 left-4 flex max-w-[290px] items-center gap-4 rounded-2xl border border-[#E5EFEB] bg-white p-5 shadow-xl shadow-[#183C3A]/10 sm:-left-7">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DDF5EE] text-[#079E91]">
                                <ShieldCheck size={26} />
                            </div>

                            <div>
                                <p className="font-bold text-[#183C3A]">
                                    Care you can trust
                                </p>
                                <p className="mt-1 text-xs leading-5 text-[#718581]">
                                    Making informed pet-care decisions easier.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Text and features */}
                    <div className="pt-5 lg:pt-0">
                        <span className="text-sm font-bold uppercase tracking-[2px] text-[#079E91]">
                            More than just an app
                        </span>

                        <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#183C3A] sm:text-4xl">
                            A better experience for
                            <span className="text-[#079E91]"> every pet parent.</span>
                        </h3>

                        <p className="mt-5 text-base leading-8 text-[#718581]">
                            From finding a reliable veterinarian to booking a grooming
                            session or a safe daycare, Animo helps bring your pet's
                            everyday care into one convenient place.
                        </p>

                        {/* Features */}
                        <div className="mt-9 space-y-7">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div key={feature.title} className="flex gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F6F0] text-[#079E91]">
                                            <Icon size={23} />
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-[#183C3A]">
                                                {feature.title}
                                            </h4>

                                            <p className="mt-1 text-sm leading-6 text-[#718581]">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* CTA */}
                        <Link
                            href="#services"
                            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#079E91] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#087F76]"
                        >
                            Explore our services
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
