import type { CSSProperties, ReactNode } from "react";
import { gradientTextStyle } from "@/constants/landingPage";

/** The Features page only uses the site palette: learner blue, volunteer orange, and the
 *  role-neutral slate/greys used on the other pages. */
export type Tone = "learner" | "volunteer" | "neutral";

const toneClasses: Record<Tone, { tile: string; accent: string; eyebrow: string; featured: string; hover: string }> = {
    learner: {
        tile: "bg-learner-light text-learner-dark",
        accent: "text-learner-dark",
        eyebrow: "bg-learner-light text-learner-dark",
        featured: "bg-gradient-to-br from-learner-light via-white to-white border-learner/30",
        hover: "hover:border-learner/60 hover:shadow-[0_12px_32px_-12px_rgba(0,155,204,0.35)]",
    },
    volunteer: {
        tile: "bg-volunteer-light text-volunteer-dark",
        accent: "text-volunteer-dark",
        eyebrow: "bg-volunteer-light text-volunteer-dark",
        featured: "bg-gradient-to-br from-volunteer-light via-white to-white border-volunteer/30",
        hover: "hover:border-volunteer/60 hover:shadow-[0_12px_32px_-12px_rgba(227,93,11,0.35)]",
    },
    neutral: {
        tile: "bg-background-input text-action",
        accent: "text-action",
        eyebrow: "bg-background-input text-action",
        featured: "bg-white border-stroke",
        hover: "hover:border-action/40 hover:shadow-[0_12px_32px_-12px_rgba(71,85,105,0.35)]",
    },
};

/** White rounded panel on the grey page, like the home page sections. */
export function Panel({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
    return (
        <section id={id} className="scroll-mt-24 px-4 lg:px-6">
            <div className={`mx-auto w-full max-w-[1400px] rounded-3xl bg-white p-5 lg:p-8 xl:p-12 ${className}`}>
                {children}
            </div>
        </section>
    );
}

export function SectionHeader({
    tone,
    eyebrow,
    title,
    description,
    dark = false,
}: {
    tone: Tone;
    eyebrow: string;
    title: string;
    description: string;
    dark?: boolean;
}) {
    const t = toneClasses[tone];
    // Role-neutral headers use the same blue-to-orange gradient label as the home page.
    const style: CSSProperties | undefined = tone === "neutral" && !dark ? gradientTextStyle : undefined;
    return (
        <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center gap-3 text-center lg:mb-14">
            <p
                className={`rounded-full px-4 py-1 text-sm font-semibold lg:text-base ${
                    dark ? "bg-white/10 text-white" : tone === "neutral" ? "" : t.eyebrow
                }`}
                style={style}
            >
                {eyebrow}
            </p>
            <h2 className={`text-2xl font-medium leading-snug lg:text-[2.25rem] ${dark ? "text-white" : ""}`}>{title}</h2>
            <p className={`text-sm leading-normal lg:text-lg ${dark ? "text-white/70" : "text-gray-light"}`}>
                {description}
            </p>
        </div>
    );
}

/** One feature. `featured` makes it the large, tinted card of a bento grid. */
export function FeatureCard({
    tone,
    icon,
    title,
    description,
    featured = false,
    index,
}: {
    tone: Tone;
    icon: ReactNode;
    title: string;
    description: string;
    featured?: boolean;
    index?: number;
}) {
    const t = toneClasses[tone];
    return (
        <div
            className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1 lg:p-7 ${t.hover} ${
                featured ? `${t.featured} lg:col-span-2 lg:p-9` : "border-stroke bg-white"
            }`}
        >
            {index !== undefined && (
                <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-5 top-3 select-none text-5xl font-semibold opacity-[0.07] ${t.accent} ${
                        featured ? "lg:text-8xl" : ""
                    }`}
                >
                    {String(index + 1).padStart(2, "0")}
                </span>
            )}
            <div
                className={`mb-5 flex items-center justify-center rounded-2xl transition-transform duration-300 motion-safe:group-hover:scale-110 ${t.tile} ${
                    featured ? "h-14 w-14 lg:h-16 lg:w-16" : "h-12 w-12"
                }`}
            >
                {icon}
            </div>
            <h3 className={`mb-2 font-medium ${featured ? "text-xl lg:text-2xl" : "text-lg"}`}>{title}</h3>
            <p className={`leading-relaxed text-gray-light ${featured ? "max-w-md text-base" : "text-sm"}`}>{description}</p>
        </div>
    );
}
