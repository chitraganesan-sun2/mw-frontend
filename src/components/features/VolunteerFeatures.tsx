"use client";

import { FiCalendar, FiClock, FiUsers, FiAward, FiTrendingUp } from "react-icons/fi";
import { MdOutlineGroups } from "react-icons/md";
import { FeatureCard, Panel, SectionHeader } from "./shared";

const volunteerFeatures = [
    {
        icon: <FiClock className="h-5 w-5" />,
        title: "Flexible Availability",
        description: "Set a weekly schedule or one-off slots that fit your life, and sync them with your calendar.",
    },
    {
        icon: <FiCalendar className="h-5 w-5" />,
        title: "Session Management",
        description: "Accept requests, see what is coming up and review past sessions, all in one place.",
    },
    {
        icon: <FiUsers className="h-5 w-5" />,
        title: "Instant Sessions",
        description: "Post a session when you are free right now, or pick up a learner's request.",
    },
    {
        icon: <MdOutlineGroups className="h-5 w-5" />,
        title: "Host a WingTime",
        description: "Lead a group session on a topic you love and teach several learners at once.",
    },
    {
        icon: <FiTrendingUp className="h-5 w-5" />,
        title: "Smart Matching",
        description: "We suggest learners who fit your skills and availability, so you can focus on teaching.",
    },
    {
        icon: <FiAward className="h-5 w-5" />,
        title: "Hours & Certificates",
        description: "Your volunteer hours are tracked automatically, and you can download a certificate.",
    },
];

export default function VolunteerFeatures() {
    return (
        <Panel id="volunteers">
            <div>
                <SectionHeader
                    tone="volunteer"
                    eyebrow="For Volunteers"
                    title="Powerful tools for meaningful impact"
                    description="Manage your availability, connect with learners, track your hours, and make a real difference in learners' lives, all in one place."
                />
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {volunteerFeatures.map((feature, index) => (
                        <FeatureCard
                            key={feature.title}
                            tone="volunteer"
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            index={index}
                            featured={index === 0 || index === 5}
                        />
                    ))}
                </div>
            </div>
        </Panel>
    );
}
