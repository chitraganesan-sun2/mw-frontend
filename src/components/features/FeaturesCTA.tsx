"use client";

import { FiArrowRight } from "react-icons/fi";
import { useUrlParam } from "@/hooks/useUrlParam";

export default function FeaturesCTA() {
    const [, setParamMode] = useUrlParam("signup_as");

    return (
        <section className="px-4 lg:px-6">
            <div className="relative mx-auto w-full max-w-[1400px] overflow-hidden rounded-3xl bg-gradient-to-br from-learner-light via-white to-volunteer-light p-8 lg:p-14">
                <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-learner/20 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-volunteer/20 blur-3xl" />
                <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
                    <h2 className="text-2xl font-medium leading-snug lg:text-[2.5rem]">Ready to get started?</h2>
                    <p className="max-w-2xl text-sm leading-normal text-gray lg:text-lg">
                        Join learners and volunteers making meaningful connections. Start your journey with MelodyWings today.
                    </p>
                    <div className="mt-3 flex flex-col gap-3 sm:flex-row">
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
                    <p className="text-sm text-gray-light">Free to join. Start learning or teaching in minutes.</p>
                </div>
            </div>
        </section>
    );
}
