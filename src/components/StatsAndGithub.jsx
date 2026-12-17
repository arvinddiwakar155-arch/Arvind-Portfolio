import { Briefcase, GraduationCap, FolderCheck, Languages, CheckCircle2, Wrench } from "lucide-react";
import { ADDITIONAL_INFO } from "../data/portfolioData";

export default function StatsAndGithub() {
    const stats = [
        { icon: Briefcase, value: "6 Mos", label: "Digicoder Apprenticeship" },
        { icon: GraduationCap, value: "2026", label: "Diploma in IT (BTEUP)" },
        { icon: FolderCheck, value: "10+", label: "PHP, Laravel & Web Projects" },
        { icon: Languages, value: "Hindi/Eng", label: "Lucknow & Lakhimpur Kheri" }
    ];

    const tools = ["Visual Studio Code", "XAMPP", "phpMyAdmin", "Composer", "Git", "PHP & Laravel", "MySQL"];

    return (
        <section
            className="py-12 relative border-t"
            style={{
                backgroundColor: "var(--bg-section)",
                borderColor: "var(--border-subtle)"
            }}
        >
            <div className="max-w-6xl mx-auto px-5 space-y-8">
                {/* 4 Key Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.label} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                                <div
                                    className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0"
                                    style={{
                                        backgroundColor: "color-mix(in srgb, var(--c-primary) 14%, transparent)",
                                        borderColor: "color-mix(in srgb, var(--c-primary) 30%, transparent)"
                                    }}
                                >
                                    <Icon className="w-5 h-5" style={{ color: "var(--c-bright)" }} />
                                </div>
                                <div>
                                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: "var(--c-tint)" }}>
                                        {stat.value}
                                    </p>
                                    <p className="text-xs mt-0.5" style={{ color: "var(--text-soft)" }}>
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Soft Skills & Tools Strip */}
                <div className="glass-card rounded-2xl p-6 grid lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5 space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-widest" style={{ color: "var(--c-primary)" }}>
                            Additional Information &amp; Soft Skills
                        </span>
                        <h3 className="text-lg font-bold" style={{ color: "var(--c-tint)" }}>
                            Work Ethic &amp; Daily Productivity Tools
                        </h3>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--text-soft)" }}>
                            Detail-oriented approach focused on accuracy, organized digital records, and timely task execution.
                        </p>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                        <div className="flex flex-wrap gap-2">
                            {ADDITIONAL_INFO.softSkills.map((skill) => (
                                <span
                                    key={skill}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border"
                                    style={{
                                        backgroundColor: "var(--bg-card-deep)",
                                        borderColor: "var(--border-subtle)",
                                        color: "var(--c-tint)"
                                    }}
                                >
                                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "var(--c-primary)" }} />
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div
                            className="flex flex-wrap items-center gap-2 pt-3 border-t"
                            style={{ borderColor: "var(--border-subtle)" }}
                        >
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono mr-1" style={{ color: "var(--c-bright)" }}>
                                <Wrench className="w-3.5 h-3.5" /> Tools:
                            </span>
                            {tools.map((tool) => (
                                <span
                                    key={tool}
                                    className="theme-pill text-[11px] font-mono px-2.5 py-1 rounded-md"
                                >
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
