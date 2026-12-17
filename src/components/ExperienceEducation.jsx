import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, FileDown } from "lucide-react";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function ExperienceEducation() {
    return (
        <section
            id="experience"
            className="py-24 relative border-t w-full"
            style={{
                backgroundColor: "var(--bg-section)",
                borderColor: "var(--border-subtle)"
            }}
        >
            <div className="max-w-6xl mx-auto px-5 w-full">
                {/* Section Header + Download CV Button */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--c-primary)" }}>
                            04 // Credentials &amp; Journey
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ color: "var(--c-tint)" }}>
                            Apprenticeship &amp; Education
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={handleResumeDownload}
                        className="theme-btn-solid inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm w-fit shrink-0 cursor-pointer"
                    >
                        <FileDown className="w-4 h-4" /> Download Full CV (PDF)
                    </button>
                </div>

                {/* Clean 2-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start w-full">
                    {/* Left Column: Apprenticeship Experience */}
                    <div className="w-full space-y-6">
                        <div className="flex items-center gap-3 text-lg font-bold" style={{ color: "var(--c-tint)" }}>
                            <div
                                className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--c-primary) 15%, transparent)",
                                    borderColor: "color-mix(in srgb, var(--c-primary) 35%, transparent)"
                                }}
                            >
                                <Briefcase className="w-4 h-4" style={{ color: "var(--c-primary)" }} />
                            </div>
                            <span>Apprenticeship Experience</span>
                        </div>

                        {EXPERIENCE_DATA.map((exp) => (
                            <div key={exp.id} className="glass-card rounded-2xl p-6 sm:p-7 w-full">
                                <div className="theme-pill inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full mb-4">
                                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                                    <span>{exp.duration}</span>
                                </div>

                                <h3 className="text-xl font-bold" style={{ color: "var(--c-tint)" }}>
                                    {exp.role}
                                </h3>
                                <p className="font-semibold text-sm mt-1" style={{ color: "var(--c-primary)" }}>
                                    {exp.company}
                                </p>

                                <div className="flex items-center gap-1.5 text-xs mt-1.5 mb-5" style={{ color: "var(--text-soft)" }}>
                                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                                    <span>{exp.location}</span>
                                </div>

                                <ul className="space-y-3 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
                                    {exp.responsibilities.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color: "var(--c-bright)" }} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Education */}
                    <div className="w-full space-y-6">
                        <div className="flex items-center gap-3 text-lg font-bold" style={{ color: "var(--c-tint)" }}>
                            <div
                                className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--c-bright) 15%, transparent)",
                                    borderColor: "color-mix(in srgb, var(--c-bright) 35%, transparent)"
                                }}
                            >
                                <GraduationCap className="w-4 h-4" style={{ color: "var(--c-bright)" }} />
                            </div>
                            <span>Education</span>
                        </div>

                        <div className="space-y-4 w-full">
                            {EDUCATION_DATA.map((edu, index) => (
                                <div key={index} className="glass-card rounded-2xl p-5 flex items-start justify-between gap-4 w-full">
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-base font-bold" style={{ color: "var(--c-tint)" }}>
                                            {edu.qualification}
                                        </h3>
                                        <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-soft)" }}>
                                            {edu.institution}
                                        </p>
                                        <p className="text-xs mt-1.5" style={{ color: "var(--text-muted)" }}>
                                            {edu.highlight}
                                        </p>
                                    </div>
                                    <span className="theme-pill shrink-0 text-xs font-mono font-semibold px-3 py-1 rounded-lg">
                                        {edu.year}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
