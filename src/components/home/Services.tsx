
import {
    ArrowUpRight,
    PawPrint,
    Stethoscope,
    Scissors,
    House,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "Veterinary Care",
        description:
            "Expert care, regular check-ups and professional support to keep your pet healthy and happy.",
        detail: "HEALTH & WELLNESS",
        icon: Stethoscope,
        image:
            "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=90",
    },
    {
        number: "02",
        title: "Grooming",
        description:
            "From refreshing baths to professional grooming, give your pet the care and attention they deserve.",
        detail: "GROOMING & HYGIENE",
        icon: Scissors,
        image:
            "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=90",
    },
    {
        number: "03",
        title: "Pet Daycare",
        description:
            "A safe and welcoming environment where your furry friends can play, socialise and feel at home.",
        detail: "PLAY & SOCIALISE",
        icon: House,
        image:
            "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=90",
    },
];

function SolidPaw({
    color,
    size = 65,
}: {
    color: string;
    size?: number;
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <g fill={color}>
                <path d="M50 42 C40 42 29 55 27 66 C24 79 34 86 50 84 C66 86 76 79 73 66 C71 55 60 42 50 42Z" />
                <ellipse cx="19" cy="39" rx="10" ry="14" transform="rotate(-25 19 39)" />
                <ellipse cx="39" cy="19" rx="10" ry="14" transform="rotate(-10 39 19)" />
                <ellipse cx="64" cy="19" rx="10" ry="14" transform="rotate(10 64 19)" />
                <ellipse cx="83" cy="39" rx="10" ry="14" transform="rotate(25 83 39)" />
            </g>
        </svg>
    );
}

const paws = [
    { x: "2%", y: "12%", size: 75, color: "#75E3CB", rotate: -25, opacity: 0.9 },
    { x: "12%", y: "28%", size: 48, color: "#39745F", rotate: 20, opacity: 0.95 },
    { x: "22%", y: "13%", size: 57, color: "#DDF5EE", rotate: -15, opacity: 0.65 },
    { x: "33%", y: "27%", size: 72, color: "#75E3CB", rotate: 25, opacity: 0.8 },
    { x: "45%", y: "12%", size: 46, color: "#39745F", rotate: -20, opacity: 0.95 },
    { x: "57%", y: "28%", size: 64, color: "#DDF5EE", rotate: 15, opacity: 0.7 },
    { x: "70%", y: "12%", size: 76, color: "#75E3CB", rotate: -20, opacity: 0.85 },
    { x: "83%", y: "25%", size: 52, color: "#39745F", rotate: 25, opacity: 0.9 },
    { x: "94%", y: "15%", size: 69, color: "#DDF5EE", rotate: -15, opacity: 0.7 },

    { x: "5%", y: "48%", size: 55, color: "#DDF5EE", rotate: 20, opacity: 0.7 },
    { x: "17%", y: "62%", size: 76, color: "#75E3CB", rotate: -20, opacity: 0.85 },
    { x: "29%", y: "49%", size: 48, color: "#39745F", rotate: 25, opacity: 0.95 },
    { x: "42%", y: "65%", size: 68, color: "#75E3CB", rotate: -15, opacity: 0.8 },
    { x: "55%", y: "48%", size: 54, color: "#DDF5EE", rotate: 20, opacity: 0.7 },
    { x: "68%", y: "61%", size: 77, color: "#39745F", rotate: -25, opacity: 0.9 },
    { x: "81%", y: "48%", size: 52, color: "#75E3CB", rotate: 15, opacity: 0.85 },
    { x: "94%", y: "63%", size: 70, color: "#39745F", rotate: -20, opacity: 0.9 },

    { x: "3%", y: "82%", size: 68, color: "#75E3CB", rotate: 20, opacity: 0.8 },
    { x: "15%", y: "91%", size: 45, color: "#DDF5EE", rotate: -20, opacity: 0.7 },
    { x: "30%", y: "83%", size: 72, color: "#39745F", rotate: 15, opacity: 0.95 },
    { x: "45%", y: "92%", size: 53, color: "#75E3CB", rotate: -20, opacity: 0.85 },
    { x: "60%", y: "84%", size: 67, color: "#DDF5EE", rotate: 25, opacity: 0.7 },
    { x: "74%", y: "94%", size: 50, color: "#39745F", rotate: -15, opacity: 0.95 },
    { x: "87%", y: "82%", size: 76, color: "#75E3CB", rotate: 20, opacity: 0.85 },
];

const particles = [
    { x: "5%", y: "18%", size: 7, opacity: 0.8 },
    { x: "14%", y: "8%", size: 4, opacity: 0.6 },
    { x: "24%", y: "37%", size: 6, opacity: 0.75 },
    { x: "35%", y: "9%", size: 5, opacity: 0.7 },
    { x: "44%", y: "32%", size: 8, opacity: 0.65 },
    { x: "53%", y: "15%", size: 4, opacity: 0.8 },
    { x: "65%", y: "39%", size: 6, opacity: 0.7 },
    { x: "77%", y: "8%", size: 5, opacity: 0.8 },
    { x: "91%", y: "35%", size: 8, opacity: 0.65 },
    { x: "97%", y: "51%", size: 4, opacity: 0.8 },

    { x: "8%", y: "67%", size: 5, opacity: 0.7 },
    { x: "19%", y: "78%", size: 8, opacity: 0.8 },
    { x: "31%", y: "70%", size: 4, opacity: 0.65 },
    { x: "43%", y: "82%", size: 7, opacity: 0.8 },
    { x: "55%", y: "73%", size: 5, opacity: 0.7 },
    { x: "66%", y: "91%", size: 8, opacity: 0.75 },
    { x: "78%", y: "72%", size: 4, opacity: 0.8 },
    { x: "88%", y: "87%", size: 7, opacity: 0.7 },
    { x: "96%", y: "95%", size: 5, opacity: 0.85 },
    { x: "38%", y: "96%", size: 4, opacity: 0.7 },
];

export default function Services() {
    return (
        <section
            id="services"
            className="relative isolate overflow-hidden bg-[#06271F] py-24 sm:py-28 lg:py-32"
        >
            {/* Layered emerald background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    backgroundImage: `
    radial-gradient(
        ellipse at 5% 5%,
        rgba(221,245,238,0.32),
        transparent 35%
    ),
    radial-gradient(
        ellipse at 95% 95%,
        rgba(221,245,238,0.28),
        transparent 38%
    ),
    radial-gradient(
        ellipse at 75% 25%,
        rgba(117,227,203,0.18),
        transparent 40%
    ),
    linear-gradient(
        125deg,
        #174F3E 0%,
        #0D4031 25%,
        #06271F 55%,
        #15583F 78%,
        #397F60 100%
    )
`,
                }}
            />

            {/* Ambient lighting */}
            <div className="pointer-events-none absolute -left-48 top-0 z-0 h-[600px] w-[600px] rounded-full bg-[#39745F]/25 blur-[150px]" />
            <div className="pointer-events-none absolute -right-48 bottom-0 z-0 h-[650px] w-[650px] rounded-full bg-[#75E3CB]/10 blur-[160px]" />
            <div className="pointer-events-none absolute left-[35%] top-[35%] z-0 h-[400px] w-[400px] rounded-full bg-[#39745F]/15 blur-[140px]" />

            {/* Winding decorative trail */}
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full"
                viewBox="0 0 1200 1000"
                preserveAspectRatio="none"
            >
                <path
                    d="M -30 100 C 100 160, 120 270, 240 320 S 390 430, 480 490 S 620 600, 730 650 S 920 790, 1230 950"
                    stroke="#75E3CB"
                    strokeWidth="2.5"
                    strokeDasharray="4 15"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.35"
                />
            </svg>

            {/* Glowing paw prints */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                {paws.map((paw, index) => (
                    <div
                        key={index}
                        className="absolute animate-pulse"
                        style={{
                            left: paw.x,
                            top: paw.y,
                            opacity: paw.opacity,
                            transform: `rotate(${paw.rotate}deg)`,
                            filter: `
                                drop-shadow(0 0 7px ${paw.color}75)
                                drop-shadow(0 0 17px ${paw.color}45)
                            `,
                            animationDuration: `${3 + (index % 4)}s`,
                            animationDelay: `${index * 0.15}s`,
                        }}
                    >
                        <SolidPaw
                            color={paw.color}
                            size={paw.size}
                        />
                    </div>
                ))}
            </div>

            {/* Glowing floating particles */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                {particles.map((particle, index) => (
                    <span
                        key={index}
                        className="absolute animate-pulse rounded-full bg-[#75E3CB]"
                        style={{
                            left: particle.x,
                            top: particle.y,
                            width: particle.size,
                            height: particle.size,
                            opacity: particle.opacity,
                            boxShadow: `
                                0 0 8px 2px rgba(117,227,203,0.5),
                                0 0 20px 5px rgba(117,227,203,0.22)
                            `,
                            animationDuration: `${2 + (index % 4)}s`,
                            animationDelay: `${index * 0.2}s`,
                        }}
                    />
                ))}
            </div>

            {/* Oversized cropped paws around the edges */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 z-0 rotate-[20deg]"
                style={{
                    opacity: 0.2,
                    filter: "drop-shadow(0 0 28px rgba(117,227,203,0.4))",
                }}
            >
                <SolidPaw color="#75E3CB" size={290} />
            </div>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 z-0 rotate-[-18deg]"
                style={{
                    opacity: 0.2,
                    filter: "drop-shadow(0 0 28px rgba(57,116,95,0.5))",
                }}
            >
                <SolidPaw color="#39745F" size={320} />
            </div>

            {/* Decorative circular outlines */}
            <div className="pointer-events-none absolute -left-40 top-1/2 z-0 h-[440px] w-[440px] -translate-y-1/2 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -left-24 top-1/2 z-0 h-[310px] w-[310px] -translate-y-1/2 rounded-full border border-[#75E3CB]/[0.09]" />

            {/* Main content */}
            <div className="animo-container relative z-10">
                <div className="mb-14 grid items-end gap-8 lg:mb-16 lg:grid-cols-[1fr_0.8fr]">
                    <div>
                        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[1.5px] text-[#75E3CB]">
                            <PawPrint size={15} />
                            Our Services
                        </span>

                        <h2 className="max-w-xl text-4xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-[58px]">
                            Care for
                            <span className="block text-[#75E3CB]">
                                every stage.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-lg lg:justify-self-end">
                        <p className="text-base leading-8 text-white/70 sm:text-lg">
                            Every pet has different needs. Discover a range
                            of trusted services designed to keep your furry
                            friend healthy, happy and loved.
                        </p>

                        <div className="mt-6 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#75E3CB]/60" />
                            <span className="text-xs font-semibold tracking-[1.5px] text-[#75E3CB]">
                                EVERYTHING THEY NEED, IN ONE PLACE
                            </span>
                        </div>
                    </div>
                </div>

                {/* Service cards */}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.number}
                                className="group relative isolate min-h-[460px] overflow-hidden rounded-[24px] border border-white/15 bg-[#1B4A42] transition-all duration-500 hover:-translate-y-2 hover:border-[#75E3CB]/50 hover:shadow-2xl hover:shadow-black/20 sm:min-h-[500px]"
                            >
                                <div
                                    className="absolute inset-0 -z-20 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                                    style={{
                                        backgroundImage: `url('${service.image}')`,
                                    }}
                                />

                                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071F1B] via-[#102F2B]/45 to-[#102F2B]/10 transition-opacity duration-500 group-hover:opacity-90" />

                                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 sm:p-7">
                                    <span className="rounded-full border border-white/20 bg-black/15 px-3 py-1.5 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                                        {service.detail}
                                    </span>

                                    <span className="text-sm font-semibold tracking-widest text-white/80">
                                        {service.number}
                                    </span>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur-lg transition-all duration-300 group-hover:border-[#75E3CB]/50 group-hover:bg-[#75E3CB] group-hover:text-[#123D36]">
                                        <Icon size={23} strokeWidth={1.8} />
                                    </div>

                                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                                        {service.description}
                                    </p>

                                    <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                                        <span className="text-sm font-semibold text-white">
                                            Discover care
                                        </span>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[#75E3CB] group-hover:bg-[#75E3CB] group-hover:text-[#123D36]">
                                            <ArrowUpRight size={19} />
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
