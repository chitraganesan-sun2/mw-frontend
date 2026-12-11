"use client";

import { FiShield, FiLock, FiAlertTriangle, FiCheckCircle } from "react-icons/fi";
import { Panel, SectionHeader } from "./shared";

const safetyFeatures = [
    {
        icon: <FiShield className="h-5 w-5" />,
        title: "Volunteer Verification",
        description: "Every volunteer answers safety questions and is reviewed and approved by our team before working with learners.",
    },
    {
        icon: <FiLock className="h-5 w-5" />,
        title: "Privacy, Block & Report",
        description: "Control who can message you, block anyone, and report concerns. Our team reviews every report.",
    },
    {
        icon: <FiAlertTriangle className="h-5 w-5" />,
        title: "Safety Monitoring",
        description: "Automated checks and human moderators work together to keep learning safe.",
    },
    {
        icon: <FiCheckCircle className="h-5 w-5" />,
        title: "Guardian Oversight",
        description: "For learners under 18, guardians stay in control of the account and its settings.",
    },
];

export default function SafetyFeatures() {
    return (
        <Panel>
            <div>
                <SectionHeader
                    tone="neutral"
                    eyebrow="Safety & Trust"
                    title="Your safety is our priority"
                    description="Multiple layers of protection ensure a safe, respectful environment for learners, volunteers, and families."
                />
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {safetyFeatures.map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl bg-background-input p-6 transition-shadow duration-200 hover:shadow-md"
                        >
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-action">
                                {feature.icon}
                            </div>
                            <h3 className="mb-2 text-lg font-medium">{feature.title}</h3>
                            <p className="text-sm leading-relaxed text-gray-light">{feature.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mx-auto mt-12 max-w-3xl text-center">
                    <h3 className="mb-3 text-xl font-medium lg:text-2xl">Built on trust, powered by care</h3>
                    <p className="text-sm leading-relaxed text-gray-light lg:text-base">
                        MelodyWings was created to provide a safe, supportive space where learners with disabilities can
                        thrive. Every feature, from volunteer verification to privacy controls, is designed with the
                        safety and well-being of our community at its core.
                    </p>
                </div>
            </div>
        </Panel>
    );
}
