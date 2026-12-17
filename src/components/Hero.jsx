import { useState, useEffect } from "react";
import { ArrowRight, Code2, Database, Server, Sparkles, FileDown, Eye } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function Hero({ onPreviewResume }) {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = DEVELOPER_INFO.rolesTyping[roleIndex];
        const speed = isDeleting ? 45 : 85;

        const timer = setTimeout(() => {
            if (!isDeleting && displayText.length < currentRole.length) {
                setDisplayText(currentRole.slice(0, displayText.length + 1));
            } else if (isDeleting && displayText.length > 0) {
                setDisplayText(currentRole.slice(0, displayText.length - 1));
            } else if (!isDeleting && displayText.length === currentRole.length) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && displayText.length === 0) {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % DEVELOPER_INFO.rolesTyping.length);
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex]);

    return (
        <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern">
            {/* Ambient Glowing Blobs */}
            <div
                className="absolute top-20 -left-24 w-80 h-80 rounded-full blur-[120px] animate-blob pointer-events-none"
                style={{ backgroundColor: "var(--glow-1)" }}
            />
            <div
                className="absolute bottom-10 -right-24 w-96 h-96 rounded-full blur-[130px] animate-blob animation-delay-2000 pointer-events-none"
                style={{ backgroundColor: "var(--glow-2)" }}
            />

            <div className="max-w-6xl mx-auto px-5 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="theme-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono">
                        <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--c-primary)" }} />
                        <span>{DEVELOPER_INFO.role}</span>
                    </div>

                    <h1
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]"
                        style={{ color: "var(--c-tint)" }}
                    >
                        Hi, I&apos;m{" "}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage: "linear-gradient(90deg, var(--c-primary), var(--c-bright), var(--c-tint))"
                            }}
                        >
                            {DEVELOPER_INFO.name}
                        </span>
                    </h1>

                    <div className="h-9 flex items-center">
                        <span className="text-xl sm:text-2xl font-mono font-semibold" style={{ color: "var(--c-tint)" }}>
                            &gt; {displayText}
                            <span
                                className="inline-block w-2.5 h-6 ml-1 animate-pulse align-middle"
                                style={{ backgroundColor: "var(--c-primary)" }}
                            />
                        </span>
                    </div>

                    <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: "var(--text-soft)" }}>
                        {DEVELOPER_INFO.bio}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-3.5 pt-2">
                        <a
                            href="#projects"
                            className="theme-btn-solid group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm hover:scale-[1.02]"
                        >
                            View Projects
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <button
                            type="button"
                            onClick={handleResumeDownload}
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border font-semibold text-sm transition-all cursor-pointer"
                            style={{
                                backgroundColor: "color-mix(in srgb, var(--c-surface) 55%, transparent)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--c-tint)"
                            }}
                        >
                            <FileDown className="w-4 h-4" style={{ color: "var(--c-primary)" }} /> Download CV (PDF)
                        </button>
                        {onPreviewResume && (
                            <button
                                type="button"
                                onClick={onPreviewResume}
                                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border font-semibold text-sm transition-all cursor-pointer"
                                style={{
                                    backgroundColor: "transparent",
                                    borderColor: "var(--border-subtle)",
                                    color: "var(--c-bright)"
                                }}
                            >
                                <Eye className="w-4 h-4" /> Preview CV
                            </button>
                        )}
                    </div>

                    {/* Quick Stack Pills */}
                    <div className="pt-4 flex flex-wrap items-center gap-3 text-xs font-mono" style={{ color: "var(--text-soft)" }}>
                        <span
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border"
                            style={{
                                backgroundColor: "var(--bg-card-deep)",
                                borderColor: "var(--border-subtle)"
                            }}
                        >
                            <Server className="w-3.5 h-3.5" style={{ color: "var(--c-primary)" }} /> PHP &amp; Laravel MVC
                        </span>
                        <span
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border"
                            style={{
                                backgroundColor: "var(--bg-card-deep)",
                                borderColor: "var(--border-subtle)"
                            }}
                        >
                            <Database className="w-3.5 h-3.5" style={{ color: "var(--c-bright)" }} /> MySQL &amp; CRUD
                        </span>
                        <span
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border"
                            style={{
                                backgroundColor: "var(--bg-card-deep)",
                                borderColor: "var(--border-subtle)"
                            }}
                        >
                            <Code2 className="w-3.5 h-3.5" style={{ color: "var(--c-mid)" }} /> HTML5 • CSS3 • JavaScript
                        </span>
                    </div>
                </div>

                {/* Right Column: Profile Summary Window */}
                <div className="lg:col-span-5">
                    <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
                        <div
                            className="px-4 py-3 border-b flex items-center justify-between"
                            style={{
                                backgroundColor: "var(--bg-card-deep)",
                                borderColor: "var(--border-subtle)"
                            }}
                        >
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--c-mid)" }} />
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--c-primary)" }} />
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--c-bright)" }} />
                            </div>
                            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                                ArvindProfile.php
                            </span>
                        </div>

                        <div
                            className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto"
                            style={{ backgroundColor: "color-mix(in srgb, var(--c-deep) 92%, black)" }}
                        >
                            <pre style={{ color: "var(--text-soft)" }}>
                                <code>
                                    <span style={{ color: "var(--c-primary)" }}>&lt;?php</span>
                                    {"\n\n"}
                                    <span style={{ color: "var(--c-bright)" }}>return</span> [
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;name&apos;</span> =&gt;{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;Arvind Kumar&apos;</span>,
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;role&apos;</span> =&gt;{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;Web Developer | PHP | Laravel&apos;</span>,
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;education&apos;</span> =&gt;{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;Diploma in IT (2026)&apos;</span>,
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;apprentice&apos;</span> =&gt;{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;Digicoder Pvt. Ltd. (6 Mos)&apos;</span>,
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;backend&apos;</span> =&gt; [
                                    <span style={{ color: "var(--c-tint)" }}>&apos;PHP&apos;</span>,{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;Laravel&apos;</span>,{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;MySQL&apos;</span>],
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;frontend&apos;</span> =&gt; [
                                    <span style={{ color: "var(--c-tint)" }}>&apos;HTML5&apos;</span>,{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;CSS3&apos;</span>,{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;JS&apos;</span>],
                                    {"\n    "}
                                    <span style={{ color: "var(--c-bright)" }}>&apos;location&apos;</span> =&gt;{" "}
                                    <span style={{ color: "var(--c-tint)" }}>&apos;Lucknow / Lakhimpur Kheri, UP&apos;</span>,
                                    {"\n];"}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
