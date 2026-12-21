
import Link from "next/link";
import {
    ArrowUpRight,
    Heart,
    PawPrint,
    Sparkles,
    HeartHandshake,
} from "lucide-react";

export default function FinalCTA() {
    return (
        <section
            id="get-started"
            className="relative isolate overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-32 lg:py-36"
        >
            {/* Large flowing background composition */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div
                    className="absolute -left-[25%] top-[18%] h-[68%] w-[150%] rotate-[-7deg] rounded-[48%] bg-gradient-to-r from-[#E5F8F0] via-[#BFEBDD] to-[#EAF8E9]"
                />

                <div
                    className="absolute -left-[20%] top-[30%] h-[48%] w-[140%] rotate-[5deg] rounded-[50%] bg-gradient-to-r from-white/60 via-[#D9F3E8]/50 to-white/40"
                />

                <div className="absolute -right-40 top-[5%] h-[360px] w-[360px] rounded-full bg-[#F8D878]/30 blur-[80px]" />
                <div className="absolute -bottom-40 left-[5%] h-[380px] w-[380px] rounded-full bg-[#BDEBD9]/60 blur-[90px]" />

                <div className="absolute left-[7%] top-[16%] h-3 w-3 rounded-full bg-[#E7C66D]/70" />
                <div className="absolute right-[12%] top-[27%] h-2 w-2 rounded-full bg-[#079E91]/40" />
                <div className="absolute bottom-[18%] right-[8%] h-4 w-4 rounded-full bg-[#E7C66D]/60" />
            </div>

            <div className="animo-container relative">
                {/* Main CTA panel */}
                <div className="relative isolate overflow-hidden rounded-[34px] bg-gradient-to-br from-[#174F43] via-[#123D36] to-[#092D28] px-7 py-14 shadow-[0_35px_90px_rgba(18,61,54,0.20)] sm:rounded-[46px] sm:px-12 sm:py-20 lg:px-16 lg:py-24">

                    {/* Panel atmosphere */}
                    <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[460px] w-[460px] rounded-full bg-[#75E3CB]/15 blur-[65px]" />
                    <div className="pointer-events-none absolute -bottom-52 left-[15%] -z-10 h-[460px] w-[460px] rounded-full bg-[#079E91]/20 blur-[75px]" />

                    <div className="pointer-events-none absolute right-[42%] top-[10%] -z-10 text-[#75E3CB]/10">
                        <PawPrint size={110} />
                    </div>

                    <div className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

                        {/* Text */}
                        <div className="max-w-xl text-center lg:text-left">
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.7px] text-[#9BEBD8]">
                                <Heart size={15} />
                                More love, less hassle
                            </div>

                            <h2 className="text-4xl font-extrabold leading-[1.13] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                                Their world is your whole world.
                                <span className="mt-2 block text-[#75E3CB]">
                                    Let's care for it.
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-white/70 sm:text-lg lg:mx-0">
                                From finding trusted professionals to
                                discovering everyday essentials, everything
                                your best friend needs starts right here.
                            </p>

                            <Link
                                href="#services"
                                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#F8D878] px-8 py-4 text-sm font-extrabold text-[#123D36] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                            >
                                Explore pet care
                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                            <p className="mt-6 text-xs font-medium tracking-wide text-white/45">
                                Because every little paw matters.
                            </p>
                        </div>

                        {/* Photo composition */}
                        <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
                            <div className="absolute -inset-5 rotate-[-6deg] rounded-[42px] bg-[#75E3CB]/25" />
                            <div className="absolute -inset-2 rotate-[4deg] rounded-[38px] bg-[#F8D878]/80" />

                            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[32px] border border-white/20 bg-[#DDF5EE] shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1100&q=85"
                                    alt="Two happy dogs enjoying time together"
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#123D36]/35 via-transparent to-transparent" />
                            </div>

                            <div className="absolute -left-5 top-[13%] flex items-center gap-3 rounded-2xl bg-[#F8D878] px-4 py-3 shadow-xl sm:-left-9">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/50 text-[#123D36]">
                                    <HeartHandshake size={21} />
                                </div>
                                <div>
                                    <p className="text-xs font-extrabold text-[#123D36]">
                                        All paws welcome!
                                    </p>
                                    <p className="mt-0.5 text-[10px] font-medium text-[#123D36]/65">
                                        Every pet, every day
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -bottom-6 -right-4 flex h-16 w-16 rotate-12 items-center justify-center rounded-2xl border-[5px] border-[#123D36] bg-[#75E3CB] text-[#123D36] shadow-xl sm:-right-7 sm:h-[76px] sm:w-[76px]">
                                <PawPrint size={32} />
                            </div>

                            <div className="absolute -right-5 -top-7 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#079E91] shadow-lg sm:-right-8 sm:-top-9 sm:h-16 sm:w-16">
                                <Sparkles size={25} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
