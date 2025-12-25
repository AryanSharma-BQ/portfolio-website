import { useState, useRef } from "react";
import CircleLayout from "./CircleLayout";
import SkillCard from "./SkillCard";
import ProjectCard from "./ProjectCard";

import skills from "../data/skills";
import projects from "../data/projects";

const sets = [
    {
        title: "Skills",
        items: skills.map(skill => <SkillCard key={skill.title} {...skill} />),
    },
    {
        title: "Projects",
        items: projects.map(project => <ProjectCard key={project.title} {...project} />),
    },
];

export default function CircleScroller() {
    const [index, setIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const scrollLock = useRef(false);

    const handleScroll = (e) => {
        if (scrollLock.current) return;

        scrollLock.current = true;
        setIsTransitioning(true);

        const next =
            e.deltaY > 0
                ? (index + 1) % sets.length
                : (index - 1 + sets.length) % sets.length;

        setTimeout(() => {
            setIndex(next);
            setIsTransitioning(false);
        }, 350);

        setTimeout(() => {
            scrollLock.current = false;
        }, 700);
    };

    return (
        <div
            onWheel={handleScroll}
            className="h-screen w-screen flex flex-col items-center justify-center overflow-hidden bg-[#0e0e10] text-white"
        >
            <div className="absolute top-10 text-center">
                <h1 className="text-4xl font-bold tracking-wide">Hi, I'm ARYAN</h1>
                <p className="text-sm opacity-70 mt-1">
                    Full-Stack Developer · Unemployed · Broke
                </p>
            </div>

            <div
                className={`transition-all duration-500 ${isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    }`}
            >
                <CircleLayout
                    center={
                        <h2 className="text-2xl font-semibold tracking-wide">
                            {sets[index].title}
                        </h2>
                    }
                    items={sets[index].items}
                />
            </div>
        </div>
    );
}
