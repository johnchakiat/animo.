
import {
    Search,
    CalendarCheck,
    HeartHandshake,
    ArrowRight,
    PawPrint,
} from "lucide-react";
import Link from "next/link";

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Find the right care",
        description:
            "Explore trusted veterinary, grooming and daycare providers that suit your pet's needs.",
    },
    {
        number: "02",
        icon: CalendarCheck,
        title: "Choose and book",
        description:
            "Compare available services, choose what works for you and arrange an appointment.",
    },
    {
        number: "03",
        icon: HeartHandshake,
        title: "Enjoy peace of mind",
        description:
            "Let your furry friend enjoy the care they deserve while you enjoy a simpler experience.",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
        >
            <div className="animo-container">

                {/* Heading */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#DDF5EE] px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#087F76]">
                        <PawPrint size={15} />
                        Simple from the start
                    </span>

                    <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#183C3A] sm:text-5xl lg:text-6xl">
                        Great pet care,
                        <span className="text-[#079E91]"> three steps away.</span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#718581] sm:text-lg">
                        Getting the right care for your pet doesn't have
                        to be complicated. With Animo, it's as easy as
                        finding, booking and enjoying.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative grid gap-12 lg:grid-cols-3 lg:gap-8">

                    {/* Connecting line */}
                    <div className="absolute left-[16%] right-[16%] top-12 hidden border-t-2 border-dashed border-[#CDE9DD] lg:block" />

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="relative z-10 flex flex-col items-center text-center"
                            >
                                <div className="relative mb-8">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-[28px] border-4 border-white bg-[#E5F6EF] text-[#087F76] shadow-lg shadow-[#183C3A]/[0.07] transition-transform duration-300 hover:-translate-y-2">
                                        <Icon size={37} strokeWidth={1.8} />
                                    </div>

                                    <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8D878] text-xs font-extrabold text-[#183C3A]">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="text-xl font-extrabold text-[#183C3A] sm:text-2xl">
                                    {step.title}
                                </h3>

                                <p className="mt-4 max-w-xs text-sm leading-7 text-[#718581] sm:text-base">
                                    {step.description}
                                </p>

                                {index !== steps.length - 1 && (
                                    <ArrowRight
                                        size={21}
                                        className="mt-8 text-[#079E91] lg:hidden"
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 flex flex-col items-center justify-center gap-5 border-t border-[#E4EEE8] pt-12 text-center">
                    <p className="text-lg font-bold text-[#183C3A] sm:text-xl">
                        Your pet's next happy moment starts here.
                    </p>

                    <Link
                        href="#services"
                        className="inline-flex items-center gap-2 rounded-full bg-[#079E91] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#087F76]"
                    >
                        Find pet care
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
