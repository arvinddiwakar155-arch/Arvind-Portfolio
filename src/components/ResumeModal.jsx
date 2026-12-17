import { X, FileDown, ExternalLink } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function ResumeModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="w-full max-w-4xl h-[88vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
                style={{
                    backgroundColor: "var(--c-deep)",
                    borderColor: "var(--border-strong)"
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Bar */}
                <div
                    className="px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
                    style={{
                        backgroundColor: "var(--bg-card-deep)",
                        borderColor: "var(--border-subtle)"
                    }}
                >
                    <div>
                        <h3 className="text-lg font-bold" style={{ color: "var(--c-tint)" }}>
                            {DEVELOPER_INFO.name} — Curriculum Vitae (PDF)
                        </h3>
                        <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                            {DEVELOPER_INFO.role}
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <a
                            href={DEVELOPER_INFO.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--c-tint)"
                            }}
                        >
                            <ExternalLink className="w-3.5 h-3.5" /> New Tab
                        </a>
                        <button
                            type="button"
                            onClick={handleResumeDownload}
                            className="theme-btn-solid inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs cursor-pointer"
                        >
                            <FileDown className="w-3.5 h-3.5" /> Download PDF
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-xl border cursor-pointer"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--c-tint)"
                            }}
                            aria-label="Close Preview"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Embedded PDF Viewer */}
                <div className="flex-1" style={{ backgroundColor: "var(--c-surface)" }}>
                    <iframe
                        src={DEVELOPER_INFO.resumeUrl}
                        title="Arvind Kumar Resume Preview"
                        className="w-full h-full border-0"
                    />
                </div>
            </div>
        </div>
    );
}
