"use client";

import { FiCalendar, FiZap, FiMessageCircle, FiBookOpen, FiSearch } from "react-icons/fi";
import { MdOutlineGroups } from "react-icons/md";
import { FeatureCard, Panel, SectionHeader } from "./shared";

const learnerFeatures = [
    {
        icon: <FiCalendar className="h-5 w-5" />,
        title: "Easy Scheduling",
        description: "Book sessions with volunteers at times that suit you, in your own time zone, with reminders so you never miss one.",
    },
    {
        icon: <FiZap className="h-5 w-5" />,
        title: "Instant Sessions",
        description: "Need help right now? Join a live session a volunteer has posted, or post a request and a volunteer can pick it up.",
    },
    {
        icon: <MdOutlineGroups className="h-5 w-5" />,
        title: "WingTime Groups",
        description: "Join friendly group sessions on topics you enjoy and learn alongside other learners.",
    },
    {
        icon: <FiSearch className="h-5 w-5" />,
        title: "Find the Right Volunteer",
        description: "Filter by skills, subjects, languages and availability, and tell us what support works best for you.",
    },
    {
        icon: <FiMessageCircle className="h-5 w-5" />,
        title: "Messaging & Community",
        description: "Chat with your volunteers and share with other learners in the community feed.",
    },
    {
        icon: <FiBookOpen className="h-5 w-5" />,
        title: "Learning Resources",
        description: "A library of videos and materials shared by volunteers, easy to search and save.",
    },
];

export default function LearnerFeatures() {
    return (
        <Panel id="learners">
            <div>
                <SectionHeader
                    tone="learner"
                    eyebrow="For Learners"
                    title="Everything to support your learning journey"
                    description="Designed with accessibility and personalized learning in mind. Find volunteers, schedule sessions, access resources, and grow at your own pace."
                />
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {learnerFeatures.map((feature, index) => (
                        <FeatureCard
                            key={feature.title}
                            tone="learner"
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
