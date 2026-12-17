import { useState } from "react";
import { SKILLS_DATA } from "../data/portfolioData";

export default function Skills() {
    const [activeTab, setActiveTab] = useState("All");
    const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

    const filteredSkills =
        activeTab === "All"
            ? SKILLS_DATA
            : SKILLS_DATA.filter((skill) => skill.category === activeTab);

    return (
        <section
            id="skills"
            className="py-24 relative border-t"
            style={{
                backgroundColor: "var(--bg-section)",
                borderColor: "var(--border-subtle)"
            }}
        >
            <div className="max-w-6xl mx-auto px-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--c-bright)" }}>
                            02 // Key Skills &amp; Tools
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ color: "var(--c-tint)" }}>
                            Skills &amp; Technologies
                        </h2>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                                    activeTab === cat ? "theme-btn-solid" : ""
                                }`}
                                style={
                                    activeTab === cat
                                        ? { borderColor: "transparent" }
                                        : {
                                              backgroundColor: "color-mix(in srgb, var(--c-surface) 45%, transparent)",
                                              borderColor: "var(--border-subtle)",
                                              color: "var(--c-tint)"
                                          }
                                }
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredSkills.map((skill) => (
                        <div key={skill.name} className="glass-card rounded-2xl p-5 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="theme-pill text-[11px] font-mono px-2.5 py-0.5 rounded-md">
                                        {skill.category}
                                    </span>
                                    <span className="text-xs font-mono" style={{ color: "var(--c-bright)" }}>
                                        {skill.level}%
                                    </span>
                                </div>
                                <h3 className="text-base font-bold mt-3" style={{ color: "var(--c-tint)" }}>
                                    {skill.name}
                                </h3>
                                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "var(--text-soft)" }}>
                                    {skill.desc}
                                </p>
                            </div>

                            {/* Progress Bar */}
                            <div className="mt-5">
                                <div
                                    className="w-full h-1.5 rounded-full overflow-hidden"
                                    style={{ backgroundColor: "var(--bg-card-deep)" }}
                                >
                                    <div
                                        className="h-full rounded-full transition-all duration-700"
                                        style={{
                                            width: `${skill.level}%`,
                                            background: "linear-gradient(90deg, var(--c-mid), var(--c-primary), var(--c-bright))"
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
