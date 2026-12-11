"use client";

import { FiBell, FiGlobe, FiVideo, FiSmartphone } from "react-icons/fi";
import { Panel, SectionHeader } from "./shared";

const capabilities = [
    {
        icon: <FiBell className="h-6 w-6" />,
        title: "Smart Notifications",
        description: "Updates by email, push and in the app, with settings so you hear only what you want.",
    },
    {
        icon: <FiGlobe className="h-6 w-6" />,
        title: "Time Zone Support",
        description: "Every time is shown in your own time zone, with clear labels, so scheduling across countries is simple.",
    },
    {
        icon: <FiVideo className="h-6 w-6" />,
        title: "Built-In Video",
        description: "Every session comes with a Google Meet link, one click to join and no setup.",
    },
    {
        icon: <FiSmartphone className="h-6 w-6" />,
        title: "Works Everywhere",
        description: "Use MelodyWings on the web or in the Android app, on any screen size.",
    },
];

export default function PlatformCapabilities() {
    return (
        <section id="platform" className="scroll-mt-24 px-4 lg:px-6">
            <div className="relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-3xl bg-[#1E293B] p-5 text-white lg:p-8 xl:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-learner/20 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-volunteer/15 blur-3xl" />
                <div className="relative">
                    <SectionHeader
                        dark
                        tone="neutral"
                        eyebrow="Platform Capabilities"
                        title="Built with intelligence and care"
                        description="Helpful technology behind the scenes to make learning accessible and personal for everyone."
                    />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {capabilities.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors duration-300 hover:bg-white/10"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white">
                                    {item.icon}
                                </div>
                                <h3 className="mb-2 text-lg font-medium">{item.title}</h3>
                                <p className="text-sm leading-relaxed text-white/70">{item.description}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/60 lg:text-base">
                        We&apos;re continuously improving the platform based on your feedback. Your suggestions help us
                        build better features for the whole MelodyWings community.
                    </p>
                </div>
            </div>
        </section>
    );
}
