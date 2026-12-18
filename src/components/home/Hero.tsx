
import Link from "next/link";
import { ArrowRight, ShieldCheck, Heart, PawPrint } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative z-10 isolate min-h-[720px] scroll-mt-24 overflow-hidden bg-[#123D36] sm:min-h-[780px] lg:min-h-[850px]"
        >
            {/* Background photograph */}
            <div
                className="absolute inset-0 -z-20 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=2400&q=90')",
                    backgroundSize: "125% auto",
                    backgroundPosition: "left 35%",
                }}
            />

            {/* Image overlays */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102F2B]/90 via-[#102F2B]/65 to-[#102F2B]/10" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102F2B]/45 via-transparent to-[#102F2B]/25" />

            {/* Decorative background shapes */}
            <div className="pointer-events-none absolute -right-20 top-40 -z-10 h-80 w-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 top-52 -z-10 h-60 w-60 rounded-full border border-white/10" />

            {/* Navigation */}
            <Navbar />

            {/* Hero content */}
            <div className="animo-container flex min-h-[720px] items-center pb-16 pt-24 sm:min-h-[780px] sm:pt-28 lg:min-h-[850px] lg:pt-32">

                <div className="max-w-3xl -translate-y-10 animate-fade-up">

                    {/* Eyebrow label */}
                    <div className="mb-8 flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-[#75E3CB]" />
                        <span className="text-xs font-bold uppercase tracking-[3px] text-[#75E3CB]">
                            Pet care, made simple
                        </span>
                    </div>

                    {/* Main heading */}
                    <h1 className="max-w-3xl text-[46px] leading-[1.08] font-bold tracking-[-2px] text-white sm:text-6xl lg:text-[76px]">
                        Every pet deserves
                        <span className="mt-1 block text-[#75E3CB]">
                            better care.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
                        From trusted veterinary services to grooming and
                        daycare, Animo brings everything your pet needs
                        together in one simple place.
                    </p>

                    {/* CTA buttons */}
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                        <Link
                            href="#services"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#079E91] px-8 py-4 text-[15px] font-semibold text-white shadow-xl shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#08B3A2]"
                        >
                            Explore Services
                            <ArrowRight
                                size={19}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="#about"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/15 px-8 py-4 text-[15px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white/25"
                        >
                            Discover Animo
                        </Link>

                    </div>

                    {/* Trust points */}
                    <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/20 pt-7">

                        <div className="flex items-center gap-2.5 text-sm text-white/85">
                            <ShieldCheck size={19} className="text-[#75E3CB]" />
                            Trusted Providers
                        </div>

                        <div className="flex items-center gap-2.5 text-sm text-white/85">
                            <Heart size={19} className="text-[#F58D87]" />
                            Care First
                        </div>

                        <div className="flex items-center gap-2.5 text-sm text-white/85">
                            <PawPrint size={19} className="text-[#75E3CB]" />
                            All Pets Welcome
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
