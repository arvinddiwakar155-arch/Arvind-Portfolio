import { useState, useEffect } from "react";
import { Menu, X, Terminal, FileDown, Send, Palette } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function Navbar({ theme, onToggleTheme }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = ["about", "skills", "projects", "experience", "contact"];
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 140 && rect.bottom >= 140) {
                        setActiveSection(`#${id}`);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
                scrolled ? "backdrop-blur-xl py-3 shadow-xl shadow-black/40" : "backdrop-blur-md py-4"
            }`}
            style={{
                backgroundColor: scrolled
                    ? "color-mix(in srgb, var(--c-deep) 95%, transparent)"
                    : "color-mix(in srgb, var(--c-deep) 86%, transparent)",
                borderColor: "var(--border-subtle)"
            }}
        >
            <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-4">
                {/* Brand Logo */}
                <a href="#" className="flex items-center gap-2.5 group shrink-0">
                    <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors border"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--c-primary) 16%, transparent)",
                            borderColor: "color-mix(in srgb, var(--c-primary) 40%, transparent)"
                        }}
                    >
                        <Terminal className="w-4 h-4" style={{ color: "var(--c-bright)" }} />
                    </div>
                    <div className="leading-tight">
                        <span className="font-bold tracking-tight text-base block" style={{ color: "var(--c-tint)" }}>
                            {DEVELOPER_INFO.name}
                            <span style={{ color: "var(--c-primary)" }}>.in</span>
                        </span>
                        <span className="text-[10px] font-mono hidden sm:block" style={{ color: "var(--text-muted)" }}>
                            Web Developer • PHP • Laravel
                        </span>
                    </div>
                </a>

                {/* Desktop Nav Links */}
                <nav
                    className="hidden md:flex items-center gap-1 rounded-full px-2 py-1 border"
                    style={{
                        backgroundColor: "color-mix(in srgb, var(--c-surface) 38%, transparent)",
                        borderColor: "var(--border-subtle)"
                    }}
                >
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href;
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border"
                                style={
                                    isActive
                                        ? {
                                              backgroundColor: "color-mix(in srgb, var(--c-primary) 22%, transparent)",
                                              color: "var(--c-tint)",
                                              borderColor: "color-mix(in srgb, var(--c-primary) 45%, transparent)"
                                          }
                                        : {
                                              color: "var(--text-soft)",
                                              borderColor: "transparent"
                                          }
                                }
                            >
                                {link.name}
                            </a>
                        );
                    })}
                </nav>

                {/* Desktop Action Buttons */}
                <div className="hidden md:flex items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={onToggleTheme}
                        title={`Switch Theme (Current: ${theme === "ocean" ? "Ocean Cyan" : "Crimson Rose"})`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--c-surface) 50%, transparent)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--c-bright)"
                        }}
                    >
                        <Palette className="w-3.5 h-3.5" />
                        <span>{theme === "ocean" ? "Cyan" : "Crimson"}</span>
                    </button>
                    <button
                        type="button"
                        onClick={handleResumeDownload}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--c-surface) 45%, transparent)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--c-tint)"
                        }}
                    >
                        <FileDown className="w-3.5 h-3.5" style={{ color: "var(--c-primary)" }} />
                        Resume
                    </button>
                    <a
                        href="#contact"
                        className="theme-btn-solid inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs"
                    >
                        <Send className="w-3.5 h-3.5" />
                        Hire Me
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label="Switch Theme"
                        className="p-2 rounded-xl border cursor-pointer"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--c-surface) 50%, transparent)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--c-bright)"
                        }}
                    >
                        <Palette className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle Menu"
                        className="p-2 rounded-xl border cursor-pointer"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--c-surface) 50%, transparent)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--c-tint)"
                        }}
                    >
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div
                    className="md:hidden border-t px-5 py-4 space-y-2 shadow-2xl"
                    style={{
                        backgroundColor: "var(--c-deep)",
                        borderColor: "var(--border-subtle)"
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                            style={{ color: "var(--c-tint)" }}
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="pt-3 border-t grid grid-cols-2 gap-2.5" style={{ borderColor: "var(--border-subtle)" }}>
                        <button
                            type="button"
                            onClick={() => {
                                setIsOpen(false);
                                handleResumeDownload();
                            }}
                            className="py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                            style={{
                                backgroundColor: "color-mix(in srgb, var(--c-surface) 50%, transparent)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--c-tint)"
                            }}
                        >
                            <FileDown className="w-3.5 h-3.5" style={{ color: "var(--c-primary)" }} /> Resume
                        </button>
                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="theme-btn-solid py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5"
                        >
                            <Send className="w-3.5 h-3.5" /> Hire Me
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
