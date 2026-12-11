"use client";

import { FiArrowRight } from "react-icons/fi";
import { useUrlParam } from "@/hooks/useUrlParam";
import { gradientTextStyle } from "@/constants/landingPage";

const highlights = [
    { value: "3+", label: "Ways to learn" },
    { value: "Real-time", label: "Messaging" },
    { value: "Smart", label: "Matching" },
    { value: "Instant", label: "Sessions" },
];

const jumps = [
    { href: "#learners", label: "For Learners", className: "hover:border-learner hover:bg-learner-light" },
    { href: "#volunteers", label: "For Volunteers", className: "hover:border-volunteer hover:bg-volunteer-light" },
    { href: "#platform", label: "Platform", className: "hover:border-action hover:bg-background-input" },
    { href: "#safety", label: "Safety & Trust", className: "hover:border-action hover:bg-background-input" },
];

export default function FeaturesHero() {
    const [, setParamMode] = useUrlParam("signup_as");

    return (
        <section className="relative overflow-hidden px-[5%] pb-10 pt-28 lg:px-[9%] lg:pb-14 lg:pt-36">
            {/* Soft brand-colour glow behind the headline; still when the visitor prefers reduced motion. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
                <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-learner/25 blur-3xl motion-safe:animate-blob" />
                <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-volunteer/20 blur-3xl motion-safe:animate-blob motion-safe:animation-delay-2000" />
                <div className="absolute left-1/3 top-52 h-56 w-56 rounded-full bg-learner-fill/20 blur-3xl motion-safe:animate-blob motion-safe:animation-delay-4000" />
            </div>

            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
                <p className="rounded-full border border-stroke bg-white/80 px-4 py-1.5 text-sm font-semibold backdrop-blur lg:text-base">
                    <span style={gradientTextStyle}>Features</span>
                </p>
                <h1 className="text-3xl font-medium leading-tight md:text-5xl lg:text-6xl">
                    Everything you need for{" "}
                    <span style={gradientTextStyle}>meaningful learning</span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-gray-light lg:text-xl">
                    MelodyWings connects learners with disabilities to caring volunteers through a platform designed for
                    accessibility, safety, and personal learning.
                </p>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <button
                        onClick={() => setParamMode("learner")}
                        className="btn-learner-fill inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-medium"
                    >
                        Join as a Learner <FiArrowRight aria-hidden="true" />
                    </button>
                    <button
                        onClick={() => setParamMode("volunteer")}
                        className="btn-volunteer-fill inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-medium"
                    >
                        Join as a Volunteer <FiArrowRight aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="On this page" className="mt-4 flex flex-wrap justify-center gap-2">
                    {jumps.map((jump) => (
                        <a
                            key={jump.href}
                            href={jump.href}
                            className={`rounded-full border border-stroke bg-white px-4 py-2 text-sm font-medium transition-colors ${jump.className}`}
                        >
                            {jump.label}
                        </a>
                    ))}
                </nav>

                <dl className="mt-8 grid w-full grid-cols-2 gap-3 lg:grid-cols-4">
                    {highlights.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col items-center gap-1 rounded-2xl border border-stroke bg-white/80 px-4 py-5 backdrop-blur"
                        >
                            <dt className="order-2 text-sm text-gray-light">{item.label}</dt>
                            <dd className="order-1 text-xl font-medium lg:text-2xl">{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
