
import {
    ArrowRight,
    PawPrint,
    Sparkles,
} from "lucide-react";
import Link from "next/link";

const steps = [
    {
        number: "01",
        title: "Discover",
        description:
            "Explore trusted vets, groomers and pet care providers in one place.",
        color: "#079E91",
        background: "#DDF5EE",
    },
    {
        number: "02",
        title: "Connect",
        description:
            "Find the right service, compare your options and book with ease.",
        color: "#B77B28",
        background: "#FFF1D1",
    },
    {
        number: "03",
        title: "Enjoy",
        description:
            "Sit back, relax and watch your furry friend enjoy the care they deserve.",
        color: "#D66C83",
        background: "#FCE7EB",
    },
];

function SolidPaw({
    size,
    rotate = 0,
}: {
    size: number;
    rotate?: number;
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

const pawPrints = [
    { top: "7%", left: "4%", size: 42, rotate: -20 },
    { top: "17%", right: "5%", size: 48, rotate: 18 },
    { top: "36%", left: "2%", size: 34, rotate: 25 },
    { top: "53%", right: "3%", size: 44, rotate: -15 },
    { top: "76%", left: "7%", size: 48, rotate: 12 },
    { top: "90%", right: "10%", size: 38, rotate: 25 },
    { top: "29%", left: "48%", size: 28, rotate: -15 },
    { top: "70%", left: "48%", size: 34, rotate: 20 },
];

function DiscoverIllustration() {
    return (
        <svg viewBox="0 0 320 250" className="h-full w-full" fill="none">
            <ellipse cx="158" cy="218" rx="105" ry="12" fill="#183C3A" opacity=".07" />

            <circle cx="65" cy="69" r="20" fill="#BCEBDA" />
            <circle cx="261" cy="57" r="13" fill="#F8D878" />
            <path d="M246 111C255 98 269 103 268 116C280 116 282 133 268 136H245C231 134 233 116 246 111Z" fill="#A8E2D0" />

            <path d="M89 171C92 137 111 118 153 119C196 120 215 151 207 192L202 209H99L89 171Z" fill="#D99A5C" />
            <path d="M115 193L112 218H131L139 188M179 190L183 218H201L197 185" fill="#B97842" />
            <path d="M100 215H133V222H96C93 222 94 216 100 215ZM181 215H208C215 215 216 222 208 222H181Z" fill="#183C3A" />

            <path d="M113 77C91 40 73 61 89 102L112 122Z" fill="#B97842" />
            <path d="M178 77C202 40 219 61 201 103L179 122Z" fill="#B97842" />
            <path d="M110 84C99 65 94 71 101 96L112 108Z" fill="#EFAF91" />
            <path d="M181 84C193 65 200 72 191 98L180 108Z" fill="#EFAF91" />

            <ellipse cx="146" cy="113" rx="51" ry="48" fill="#E9B779" />
            <path d="M103 102C108 71 130 58 150 64C174 68 188 87 189 106C177 94 163 91 149 96C129 105 116 104 103 102Z" fill="#B97842" />

            <ellipse cx="128" cy="116" rx="5" ry="7" fill="#183C3A" />
            <ellipse cx="166" cy="116" rx="5" ry="7" fill="#183C3A" />
            <ellipse cx="147" cy="135" rx="17" ry="13" fill="#F8E2C8" />
            <ellipse cx="147" cy="129" rx="6" ry="4.5" fill="#183C3A" />
            <path d="M147 134C146 143 137 145 133 139M147 134C148 143 157 145 161 139" stroke="#183C3A" strokeWidth="2.5" strokeLinecap="round" />

            <circle cx="224" cy="154" r="32" fill="#FFFFFF" stroke="#079E91" strokeWidth="9" />
            <circle cx="224" cy="154" r="22" fill="#DDF5EE" />
            <path d="M246 177L270 201" stroke="#087F76" strokeWidth="12" strokeLinecap="round" />
            <path d="M213 151C217 143 224 139 232 141" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

            <path d="M61 143V163M51 153H71M255 35V47M249 41H261" stroke="#079E91" strokeWidth="3" strokeLinecap="round" />
            <path d="M79 37L82 45L90 48L82 51L79 59L76 51L68 48L76 45L79 37Z" fill="#F8D878" />
        </svg>
    );
}

function ConnectIllustration() {
    return (
        <svg viewBox="0 0 320 250" className="h-full w-full" fill="none">
            <ellipse cx="160" cy="218" rx="105" ry="12" fill="#183C3A" opacity=".07" />

            <circle cx="62" cy="72" r="19" fill="#F8D878" />
            <circle cx="259" cy="61" r="13" fill="#F4D9A5" />
            <path d="M248 125C260 111 276 117 274 130C287 130 288 148 273 150H250C235 149 235 131 248 125Z" fill="#F8D878" />

            <rect x="80" y="54" width="160" height="155" rx="20" fill="#E5C17E" />
            <rect x="73" y="45" width="160" height="155" rx="20" fill="#FFFFFF" />
            <path d="M73 65C73 54 82 45 93 45H213C224 45 233 54 233 65V83H73V65Z" fill="#E9A83F" />
            <path d="M111 37V59M195 37V59" stroke="#A87526" strokeWidth="9" strokeLinecap="round" />

            {Array.from({ length: 3 }).map((_, row) =>
                Array.from({ length: 4 }).map((_, col) => (
                    <circle
                        key={`${row}-${col}`}
                        cx={105 + col * 33}
                        cy={110 + row * 27}
                        r="8"
                        fill={
                            row === 1 && col === 2
                                ? "#079E91"
                                : "#F2E8D7"
                        }
                    />
                ))
            )}

            <circle cx="221" cy="176" r="34" fill="#079E91" stroke="#FFFFFF" strokeWidth="7" />
            <path d="M205 176L217 188L239 163" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

            <g transform="translate(45 163) rotate(-17 20 20)" fill="#E9A83F">
                <ellipse cx="11" cy="13" rx="5" ry="7" />
                <ellipse cx="23" cy="8" rx="5" ry="7" />
                <ellipse cx="35" cy="13" rx="5" ry="7" />
                <path d="M23 19C14 19 8 31 14 36C18 40 21 35 23 35C26 35 30 40 34 36C40 31 32 19 23 19Z" />
            </g>

            <path d="M264 179V195M256 187H272M55 37V51M48 44H62" stroke="#B77B28" strokeWidth="3" strokeLinecap="round" />
        </svg>
    );
}

function EnjoyIllustration() {
    return (
        <svg viewBox="0 0 320 250" className="h-full w-full" fill="none">
            <ellipse cx="158" cy="218" rx="105" ry="12" fill="#183C3A" opacity=".07" />

            <circle cx="67" cy="68" r="19" fill="#F7C5CF" />
            <circle cx="255" cy="61" r="13" fill="#F8D878" />

            <path d="M249 94C237 79 217 95 249 120C281 95 261 79 249 94Z" fill="#E98A9D" />
            <path d="M72 133C63 122 49 135 72 154C95 135 81 122 72 133Z" fill="#E98A9D" />

            <path d="M92 174C95 138 115 122 159 122C201 122 218 151 211 191L205 211H105L92 174Z" fill="#E5B77F" />
            <path d="M117 194L112 218H132L140 188M180 190L185 218H204L197 185" fill="#BF8751" />
            <path d="M102 215H133V222H98C94 222 96 216 102 215ZM183 215H210C216 215 216 222 210 222H183Z" fill="#183C3A" />

            <path d="M113 80C90 42 74 61 91 109L117 122Z" fill="#BF8751" />
            <path d="M179 80C202 42 218 61 201 109L178 122Z" fill="#BF8751" />

            <ellipse cx="146" cy="116" rx="51" ry="49" fill="#EBC28E" />
            <path d="M102 103C107 74 125 63 147 65C173 65 189 84 191 106C175 94 160 95 146 99C128 105 114 107 102 103Z" fill="#BF8751" />

            <path d="M124 115C124 108 134 108 134 115" stroke="#183C3A" strokeWidth="3" strokeLinecap="round" />
            <path d="M158 115C158 108 168 108 168 115" stroke="#183C3A" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="146" cy="136" rx="19" ry="14" fill="#F8E2C8" />
            <ellipse cx="146" cy="130" rx="6" ry="4.5" fill="#183C3A" />
            <path d="M146 135C145 144 135 146 131 139M146 135C147 144 157 146 161 139" stroke="#183C3A" strokeWidth="2.5" strokeLinecap="round" />

            <path d="M113 160C132 171 163 171 181 158" stroke="#079E91" strokeWidth="9" strokeLinecap="round" />
            <circle cx="147" cy="170" r="7" fill="#F8D878" />

            <path d="M260 152L264 163L275 167L264 171L260 182L256 171L245 167L256 163L260 152Z" fill="#E98A9D" />
            <path d="M72 40L76 50L86 54L76 58L72 68L68 58L58 54L68 50L72 40Z" fill="#E98A9D" />
            <path d="M224 42V57M217 50H231" stroke="#D66C83" strokeWidth="3" strokeLinecap="round" />
        </svg>
    );
}

const illustrations = [
    DiscoverIllustration,
    ConnectIllustration,
    EnjoyIllustration,
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="relative isolate overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
        >
            {/* Subtle solid paw-print background */}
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
                <div className="mx-auto mb-20 max-w-3xl text-center">
                    <span className="mb-5 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[2.5px] text-[#079E91]">
                        <PawPrint size={16} />
                        The Animo experience
                    </span>

                    <h2 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#183C3A] sm:text-5xl lg:text-6xl">
                        From searching
                        <br />
                        to <span className="relative inline-block text-[#079E91]">
                            tail-wagging.
                            <svg
                                className="absolute -bottom-2 left-0 w-full"
                                viewBox="0 0 250 12"
                                fill="none"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M3 8C63 1 174 1 247 7"
                                    stroke="#F8D878"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h2>

                    <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-[#718581] sm:text-lg">
                        Better care for your best friend doesn't have to
                        be complicated. Here's how Animo makes it happen.
                    </p>
                </div>

                {/* Journey */}
                <div className="relative">

                    {/* Desktop connecting trail */}
                    <svg
                        className="pointer-events-none absolute left-0 top-[125px] hidden h-[125px] w-full lg:block"
                        viewBox="0 0 1000 125"
                        preserveAspectRatio="none"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M115 55C225 55 235 105 340 105C450 105 490 12 620 12C760 12 765 75 890 75"
                            stroke="#B9DED0"
                            strokeWidth="3"
                            strokeDasharray="8 11"
                            strokeLinecap="round"
                        />
                        <circle cx="115" cy="55" r="7" fill="#079E91" />
                        <circle cx="340" cy="105" r="7" fill="#E9A83F" />
                        <circle cx="620" cy="12" r="7" fill="#E98A9D" />
                        <circle cx="890" cy="75" r="7" fill="#079E91" />
                    </svg>

                    {/* Mobile connecting trail */}
                    <div className="absolute bottom-20 left-[27px] top-20 border-l-2 border-dashed border-[#B9DED0] lg:hidden" />

                    <div className="grid gap-16 lg:grid-cols-3 lg:gap-10">
                        {steps.map((step, index) => {
                            const Illustration = illustrations[index];

                            return (
                                <article
                                    key={step.number}
                                    className="group relative flex flex-col items-center text-center lg:px-3"
                                >
                                    <div
                                        className="relative mb-8 h-[230px] w-full max-w-[310px] transition-transform duration-500 group-hover:-translate-y-2"
                                        style={{
                                            background: `radial-gradient(ellipse at center, ${step.background} 0%, transparent 70%)`,
                                        }}
                                    >
                                        <Illustration />

                                        <div
                                            className="absolute right-3 top-2 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white text-sm font-extrabold shadow-sm"
                                            style={{
                                                backgroundColor: step.background,
                                                color: step.color,
                                            }}
                                        >
                                            {step.number}
                                        </div>
                                    </div>

                                    <div className="relative z-10">
                                        <span
                                            className="mb-3 block text-[11px] font-extrabold uppercase tracking-[2.5px]"
                                            style={{ color: step.color }}
                                        >
                                            Step {step.number}
                                        </span>

                                        <h3 className="text-3xl font-extrabold tracking-tight text-[#183C3A]">
                                            {step.title}
                                            <span
                                                className="ml-1 inline-block text-2xl"
                                                style={{ color: step.color }}
                                            >
                                                .
                                            </span>
                                        </h3>

                                        <p className="mx-auto mt-4 max-w-[290px] text-sm leading-7 text-[#718581] sm:text-base">
                                            {step.description}
                                        </p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>

                {/* Closing CTA */}
                <div className="mt-24 flex flex-col items-center text-center">
                    <div className="mb-5 flex items-center gap-2 text-[#079E91]">
                        <Sparkles size={19} />
                        <span className="text-sm font-bold">
                            And just like that...
                        </span>
                        <Sparkles size={19} />
                    </div>

                    <h3 className="max-w-xl text-2xl font-extrabold leading-snug text-[#183C3A] sm:text-3xl">
                        More happy moments.
                        <span className="text-[#079E91]"> Less hassle.</span>
                    </h3>

                    <Link
                        href="#services"
                        className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#079E91] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#079E91]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#087F76] hover:shadow-xl"
                    >
                        Find your pet's care
                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}
