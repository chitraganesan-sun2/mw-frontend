"use client";

import { FiBell, FiGlobe, FiVideo, FiSmartphone } from "react-icons/fi";
import { FeatureCard, Panel, SectionHeader } from "./shared";

const capabilities = [
    {
        icon: <FiBell className="h-5 w-5" />,
        title: "Smart Notifications",
        description: "Updates by email, push and in the app, with settings so you hear only what you want.",
    },
    {
        icon: <FiGlobe className="h-5 w-5" />,
        title: "Time Zone Support",
        description: "Every time is shown in your own time zone, with clear labels, so scheduling across countries is simple.",
    },
    {
        icon: <FiVideo className="h-5 w-5" />,
        title: "Built-In Video",
        description: "Every session comes with a Google Meet link, one click to join and no setup.",
    },
    {
        icon: <FiSmartphone className="h-5 w-5" />,
        title: "Works Everywhere",
        description: "Use MelodyWings on the web or in the Android app, on any screen size.",
    },
];

export default function PlatformCapabilities() {
    return (
        <Panel id="platform">
            <div>
                <SectionHeader
                    tone="neutral"
                    eyebrow="Platform Capabilities"
                    title="Built with intelligence and care"
                    description="Helpful technology behind the scenes to make learning accessible and personal for everyone."
                />
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {capabilities.map((item, index) => (
                        <FeatureCard
                            key={item.title}
                            tone="neutral"
                            icon={item.icon}
                            title={item.title}
                            description={item.description}
                            index={index}
                        />
                    ))}
                </div>
                <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-gray-light lg:text-base">
                    We&apos;re continuously improving the platform based on your feedback. Your suggestions help us
                    build better features for the whole MelodyWings community.
                </p>
            </div>
        </Panel>
    );
}
