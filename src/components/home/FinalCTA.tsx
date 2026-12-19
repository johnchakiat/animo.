
import Link from "next/link";
import {
    ArrowUpRight,
    Heart,
    PawPrint,
    Sparkles,
} from "lucide-react";

export default function FinalCTA() {
    return (
        <section
            id="get-started"
            className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
        >
            <div className="animo-container">
                <div className="relative isolate overflow-hidden rounded-[32px] bg-[#123D36] px-7 py-16 text-center sm:px-12 sm:py-20 lg:px-20 lg:py-24">

                    {/* Decorative background elements */}
                    <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
                    <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute right-[15%] top-[18%] -z-10 text-[#75E3CB]/20">
                        <PawPrint size={75} />
                    </div>
                    <div className="pointer-events-none absolute bottom-[15%] left-[12%] -z-10 text-[#F8D878]/30">
                        <Sparkles size={42} />
                    </div>

                    <div className="mx-auto max-w-3xl">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#75E3CB]">
                            <Heart size={15} />
                            More love, less hassle
                        </div>

                        <h2 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Give your best friend
                            <span className="block text-[#75E3CB]">
                                the care they deserve.
                            </span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
                            From everyday essentials to finding the right
                            professionals, make your pet's care journey a
                            little easier with Animo.
                        </p>

                        <Link
                            href="#services"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#75E3CB] px-8 py-4 text-sm font-extrabold text-[#123D36] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                        >
                            Explore pet care
                            <ArrowUpRight
                                size={19}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>

                        <p className="mt-6 text-xs font-medium text-white/45">
                            Because every little paw matters.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
