
import {
    Quote,
    PawPrint,
    Sparkles,
    Heart,
    Star,
} from "lucide-react";

const testimonials = [
    {
        name: "Olivia Parker",
        pet: "Pet parent of Max",
        initials: "OP",
        petName: "Max",
        quote:
            "Finding the right care for Max feels so much easier when everything I need is in one place. Animo makes the whole experience feel simple.",
        color: "bg-[#DDF5EE]",
        image:
            "https://images.unsplash.com/photo-1552053831-71594a27632d?w=700&auto=format&fit=crop&q=85",
    },
    {
        name: "Daniel Wilson",
        pet: "Pet parent of Bella",
        initials: "DW",
        petName: "Bella",
        quote:
            "I love the idea of being able to discover grooming and veterinary services without having to search through countless different places.",
        color: "bg-[#FFF0CD]",
        image:
            "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&auto=format&fit=crop&q=85",
    },
    {
        name: "Sophia Martin",
        pet: "Pet parent of Milo",
        initials: "SM",
        petName: "Milo",
        quote:
            "Pet care should be convenient and stress-free. Animo brings together exactly the kind of services that make life easier for pet parents.",
        color: "bg-[#FCE6E5]",
        image:
            "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&auto=format&fit=crop&q=85",
    },
];

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            className="relative isolate overflow-hidden bg-[#123D36] py-24 sm:py-28 lg:py-32"
        >
            {/* Ambient background decoration */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/[0.07]" />

            <div className="pointer-events-none absolute left-[8%] top-[42%] text-[#75E3CB]/20">
                <PawPrint size={48} strokeWidth={1.2} />
            </div>

            <div className="pointer-events-none absolute right-[7%] top-[25%] rotate-12 text-[#F8D878]/30">
                <Sparkles size={38} strokeWidth={1.4} />
            </div>

            <div className="animo-container relative z-10">
                {/* Heading */}
                <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
                    <div className="max-w-2xl">
                        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#75E3CB]">
                            <PawPrint size={15} />
                            Happy pets, happy people
                        </span>

                        <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            A little love goes
                            <span className="text-[#75E3CB]"> a long way.</span>
                        </h2>
                    </div>

                    <div className="max-w-md lg:pb-2">
                        <p className="text-base leading-8 text-white/65 sm:text-lg">
                            Great pet care makes a difference. Here's the kind
                            of experience we want every pet parent to have
                            with Animo.
                        </p>

                        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#F8D878]/25 bg-[#F8D878]/[0.08] p-4">
                            <Sparkles
                                size={18}
                                className="mt-0.5 shrink-0 text-[#F8D878]"
                            />
                            <p className="text-xs leading-5 text-white/75">
                                <span className="font-bold text-[#F8D878]">
                                    Illustrative examples only.
                                </span>{" "}
                                These testimonials, names and pet details are
                                fictional placeholders, not real customer reviews.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Featured testimonial */}
                <article className="relative overflow-hidden rounded-[32px] bg-[#DDF5EE] p-6 sm:p-9 lg:p-11">
                    <div className="grid items-center gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                        {/* Featured quote */}
                        <div className="relative z-10 flex flex-col">
                            <div className="flex items-center justify-between">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#087F76] shadow-sm">
                                    <Quote size={27} />
                                </div>

                                <span className="rounded-full bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#087F76]">
                                    Featured example
                                </span>
                            </div>

                            <p className="mb-5 mt-9 text-xs font-bold uppercase tracking-[2px] text-[#087F76]/65">
                                A simpler way to care
                            </p>

                            <blockquote className="text-2xl font-bold leading-[1.5] tracking-tight text-[#183C3A] sm:text-3xl lg:text-[34px]">
                                “{testimonials[0].quote}”
                            </blockquote>

                            <div className="mt-9 flex items-center justify-between border-t border-[#183C3A]/10 pt-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#123D36] text-sm font-extrabold text-white">
                                        {testimonials[0].initials}
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-extrabold text-[#183C3A]">
                                            {testimonials[0].name}
                                        </h3>
                                        <p className="mt-1 text-xs text-[#55756C]">
                                            {testimonials[0].pet}
                                        </p>
                                    </div>
                                </div>

                                <Heart
                                    size={23}
                                    className="text-[#087F76]/50"
                                />
                            </div>

                            <span className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#55756C]/75">
                                Fictional example · Not a real review
                            </span>
                        </div>

                        {/* Featured pet photograph */}
                        <div className="relative mx-auto w-full max-w-[440px]">
                            <div className="absolute -right-3 -top-3 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#F8D878] text-[#183C3A] shadow-lg sm:-right-5 sm:-top-5">
                                <Sparkles size={25} />
                            </div>

                            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[26px] bg-[#B8DCCB]">
                                <img
                                    src={testimonials[0].image}
                                    alt="Golden retriever representing Max"
                                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                />

                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#123D36]/80 via-[#123D36]/20 to-transparent p-6 pt-20">
                                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
                                        <PawPrint size={15} />
                                        Meet Max
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-5 -left-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-7">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0CD] text-[#B47A19]">
                                    <Heart size={18} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="text-xs font-extrabold text-[#183C3A]">
                                        All about love
                                    </p>
                                    <p className="text-[10px] text-[#879B92]">
                                        Every paw matters
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>

                {/* Supporting testimonials */}
                <div className="mt-7 grid gap-5 lg:grid-cols-2">
                    {testimonials.slice(1).map((testimonial, index) => (
                        <article
                            key={testimonial.name}
                            className="group relative overflow-hidden rounded-[28px] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 sm:p-8"
                        >
                            <div className="mb-6 flex items-center justify-between">
                                <div
                                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${testimonial.color} text-[#183C3A]`}
                                >
                                    <Quote size={22} />
                                </div>

                                <div className="flex gap-1 text-[#E8B94C]">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={13}
                                            fill="currentColor"
                                            strokeWidth={1}
                                        />
                                    ))}
                                </div>
                            </div>

                            <blockquote className="text-lg font-semibold leading-8 text-[#36574F]">
                                “{testimonial.quote}”
                            </blockquote>

                            <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E8F0EB] pt-5">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E5F6EF] text-xs font-extrabold text-[#087F76]">
                                        {testimonial.initials}
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="text-sm font-extrabold text-[#183C3A]">
                                            {testimonial.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-[#879B92]">
                                            {testimonial.pet}
                                        </p>
                                    </div>
                                </div>

                                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
                                    <img
                                        src={testimonial.image}
                                        alt={`Pet representing ${testimonial.petName}`}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>

                            <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#A0B1A9]">
                                Fictional example · Not a real review
                            </p>
                        </article>
                    ))}
                </div>

                {/* Closing message */}
                <div className="mt-16 flex flex-col items-center gap-3 text-center">
                    <div className="flex items-center gap-2 text-[#75E3CB]">
                        <Sparkles size={16} />
                        <PawPrint size={25} />
                        <Sparkles size={16} />
                    </div>

                    <p className="text-sm font-semibold text-white/75 sm:text-base">
                        Real stories will belong here as our Animo community grows.
                    </p>
                </div>
            </div>
        </section>
    );
}
