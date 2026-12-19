
import { Quote, PawPrint, Sparkles } from "lucide-react";

const testimonials = [
    {
        name: "Olivia Parker",
        pet: "Pet parent of Max",
        initials: "OP",
        quote:
            "Finding the right care for Max feels so much easier when everything I need is in one place. Animo makes the whole experience feel simple.",
        color: "bg-[#DDF5EE]",
    },
    {
        name: "Daniel Wilson",
        pet: "Pet parent of Bella",
        initials: "DW",
        quote:
            "I love the idea of being able to discover grooming and veterinary services without having to search through countless different places.",
        color: "bg-[#FFF0CD]",
    },
    {
        name: "Sophia Martin",
        pet: "Pet parent of Milo",
        initials: "SM",
        quote:
            "Pet care should be convenient and stress-free. Animo brings together exactly the kind of services that make life easier for pet parents.",
        color: "bg-[#FCE6E5]",
    },
];

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            className="relative overflow-hidden bg-[#123D36] py-24 sm:py-28 lg:py-32"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/[0.07]" />

            <div className="animo-container relative z-10">

                {/* Section heading */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[1.8px] text-[#75E3CB]">
                        <PawPrint size={15} />
                        Happy pets, happy people
                    </span>

                    <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                        A little love goes
                        <span className="text-[#75E3CB]"> a long way.</span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
                        Great pet care makes a difference. Here's the kind
                        of experience we want every pet parent to have
                        with Animo.
                    </p>

                    {/* Fictional content disclosure */}
                    <div className="mx-auto mt-7 inline-flex max-w-xl items-center gap-2 rounded-xl border border-[#F8D878]/30 bg-[#F8D878]/10 px-4 py-3 text-left">
                        <Sparkles size={17} className="shrink-0 text-[#F8D878]" />
                        <p className="text-xs leading-5 text-white/80">
                            <span className="font-bold text-[#F8D878]">
                                Illustrative examples only.
                            </span>{" "}
                            These testimonials, names and pet details are fictional
                            placeholders, not real customer reviews.
                        </p>
                    </div>
                </div>

                {/* Testimonial cards */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <article
                            key={testimonial.name}
                            className="group relative flex flex-col rounded-[26px] border border-white/10 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/15 sm:p-8"
                        >
                            <div className="mb-7 flex items-center justify-between">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${testimonial.color} text-[#183C3A]`}>
                                    <Quote size={23} />
                                </div>

                                <span className="rounded-full bg-[#F0F5F2] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#718581]">
                                    Sample {index + 1}
                                </span>
                            </div>

                            <p className="flex-1 text-base leading-8 text-[#48625B]">
                                "{testimonial.quote}"
                            </p>

                            <div className="mt-8 flex items-center gap-3 border-t border-[#E8F0EB] pt-6">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5F6EF] text-sm font-extrabold text-[#087F76]">
                                    {testimonial.initials}
                                </div>

                                <div>
                                    <h3 className="text-sm font-extrabold text-[#183C3A]">
                                        {testimonial.name}
                                    </h3>
                                    <p className="mt-1 text-xs text-[#879B92]">
                                        {testimonial.pet}
                                    </p>
                                </div>
                            </div>

                            <span className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#A0B1A9]">
                                Fictional example · Not a real review
                            </span>
                        </article>
                    ))}
                </div>

                {/* Closing message */}
                <div className="mt-16 flex flex-col items-center gap-3 text-center">
                    <PawPrint size={25} className="text-[#75E3CB]" />
                    <p className="text-sm font-semibold text-white/75 sm:text-base">
                        Real stories will belong here as our Animo community grows.
                    </p>
                </div>
            </div>
        </section>
    );
}
