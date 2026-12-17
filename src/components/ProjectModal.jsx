import { X, CheckCircle2, ExternalLink, Database, Table2 } from "lucide-react";

const GitHubIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
    </svg>
);

export default function ProjectModal({ project, onClose }) {
    if (!project) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl"
                style={{
                    backgroundColor: "var(--c-deep)",
                    borderColor: "var(--border-strong)"
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    className="p-6 border-b flex items-start justify-between"
                    style={{
                        background:
                            "linear-gradient(135deg, color-mix(in srgb, var(--c-surface) 75%, transparent), color-mix(in srgb, var(--c-mid) 35%, transparent))",
                        borderColor: "var(--border-subtle)"
                    }}
                >
                    <div>
                        <span className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--c-bright)" }}>
                            {project.category}
                        </span>
                        <h3 className="text-2xl font-bold mt-1" style={{ color: "var(--c-tint)" }}>
                            {project.title}
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl cursor-pointer border"
                        style={{
                            backgroundColor: "var(--bg-card-deep)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--c-tint)"
                        }}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                        {project.description}
                    </p>

                    {/* MySQL & Backend Architecture Proof Box */}
                    {project.dbArchitecture && (
                        <div
                            className="rounded-xl border p-4 space-y-3"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-strong)"
                            }}
                        >
                            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider" style={{ color: "var(--c-primary)" }}>
                                <Database className="w-4 h-4" />
                                <span>Laravel &amp; MySQL Database Schema</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {project.dbArchitecture.tables.map((tbl) => (
                                    <span
                                        key={tbl}
                                        className="theme-pill inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md"
                                    >
                                        <Table2 className="w-3 h-3" /> {tbl}
                                    </span>
                                ))}
                            </div>
                            <p className="text-xs font-mono" style={{ color: "var(--text-soft)" }}>
                                {project.dbArchitecture.features}
                            </p>
                        </div>
                    )}

                    <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: "var(--c-bright)" }}>
                            Key Technical Highlights
                        </h4>
                        <ul className="space-y-2.5">
                            {project.highlights.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--c-tint)" }}>
                                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--c-primary)" }} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider mb-2.5" style={{ color: "var(--c-bright)" }}>
                            Tech Stack Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                                <span
                                    key={t}
                                    className="theme-pill text-xs font-mono px-3 py-1 rounded-lg"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-3">
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-2.5 px-4 rounded-xl border font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--c-tint)"
                            }}
                        >
                            <GitHubIcon className="w-4 h-4" /> GitHub Profile
                        </a>
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="theme-btn-solid flex-1 py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" /> Open Live Project
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
