import { useState } from "react";
import { Mail, MapPin, Phone, Copy, Check, Send, Loader2, Languages } from "lucide-react";
import { DEVELOPER_INFO, ADDITIONAL_INFO } from "../data/portfolioData";

export default function Contact() {
    const [copiedField, setCopiedField] = useState("");
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(""), 2000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        const ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

        if (ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
            const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
            const body = encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
            );
            window.location.href = `mailto:${DEVELOPER_INFO.email}?subject=${subject}&body=${body}`;
            setStatus("sent");
            setTimeout(() => {
                setStatus("idle");
                setFormData({ name: "", email: "", message: "" });
            }, 3000);
            return;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: ACCESS_KEY,
                    subject: `New Portfolio Message from ${formData.name}`,
                    from_name: "Arvind Kumar Portfolio",
                    ...formData
                })
            });
            const result = await response.json();
            if (result.success) {
                setStatus("sent");
                setFormData({ name: "", email: "", message: "" });
                setTimeout(() => setStatus("idle"), 4000);
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <section
            id="contact"
            className="py-24 relative border-t"
            style={{
                backgroundColor: "var(--bg-section)",
                borderColor: "var(--border-subtle)"
            }}
        >
            <div className="max-w-6xl mx-auto px-5">
                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    {/* Left Info */}
                    <div className="lg:col-span-5 space-y-6">
                        <span className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--c-primary)" }}>
                            05 // Get In Touch
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: "var(--c-tint)" }}>
                            Need a PHP &amp; Laravel Web Developer?
                        </h2>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                            Motivated Web Developer ready to contribute with HTML5, CSS3, JavaScript, PHP, Laravel, and MySQL. Currently based in {DEVELOPER_INFO.currentLocation} (Home: {DEVELOPER_INFO.location}).
                        </p>

                        <div className="space-y-3.5 pt-1">
                            {/* Phone Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                                        style={{ backgroundColor: "color-mix(in srgb, var(--c-primary) 16%, transparent)" }}
                                    >
                                        <Phone className="w-5 h-5" style={{ color: "var(--c-primary)" }} />
                                    </div>
                                    <div>
                                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                            Mobile / WhatsApp
                                        </p>
                                        <a
                                            href="tel:+917570966417"
                                            className="text-sm font-semibold transition-colors"
                                            style={{ color: "var(--c-tint)" }}
                                        >
                                            {DEVELOPER_INFO.phone}
                                        </a>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleCopy("7570966417", "phone")}
                                    className="p-2 rounded-lg border transition-colors cursor-pointer"
                                    style={{
                                        backgroundColor: "var(--bg-card-deep)",
                                        borderColor: "var(--border-subtle)",
                                        color: "var(--c-bright)"
                                    }}
                                    title="Copy Phone Number"
                                >
                                    {copiedField === "phone" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>

                            {/* Email Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                                        style={{ backgroundColor: "color-mix(in srgb, var(--c-bright) 16%, transparent)" }}
                                    >
                                        <Mail className="w-5 h-5" style={{ color: "var(--c-bright)" }} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                            Email Address
                                        </p>
                                        <a
                                            href={`mailto:${DEVELOPER_INFO.email}`}
                                            className="text-sm font-semibold truncate block transition-colors"
                                            style={{ color: "var(--c-tint)" }}
                                        >
                                            {DEVELOPER_INFO.email}
                                        </a>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleCopy(DEVELOPER_INFO.email, "email")}
                                    className="p-2 rounded-lg border transition-colors cursor-pointer shrink-0"
                                    style={{
                                        backgroundColor: "var(--bg-card-deep)",
                                        borderColor: "var(--border-subtle)",
                                        color: "var(--c-bright)"
                                    }}
                                    title="Copy Email"
                                >
                                    {copiedField === "email" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>

                            {/* Location Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                                    style={{ backgroundColor: "color-mix(in srgb, var(--c-mid) 25%, transparent)" }}
                                >
                                    <MapPin className="w-5 h-5" style={{ color: "var(--c-bright)" }} />
                                </div>
                                <div>
                                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                        Location
                                    </p>
                                    <p className="text-sm font-semibold" style={{ color: "var(--c-tint)" }}>
                                        {DEVELOPER_INFO.currentLocation} • {DEVELOPER_INFO.location}
                                    </p>
                                </div>
                            </div>

                            {/* Languages Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                                    style={{ backgroundColor: "color-mix(in srgb, var(--c-primary) 16%, transparent)" }}
                                >
                                    <Languages className="w-5 h-5" style={{ color: "var(--c-primary)" }} />
                                </div>
                                <div>
                                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                        Languages Known
                                    </p>
                                    <p className="text-sm font-semibold" style={{ color: "var(--c-tint)" }}>
                                        {ADDITIONAL_INFO.languages.join(", ")}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-mono mb-2" style={{ color: "var(--text-muted)" }}>
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter your name"
                                        className="theme-input w-full px-4 py-3 rounded-xl text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono mb-2" style={{ color: "var(--text-muted)" }}>
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="you@example.com"
                                        className="theme-input w-full px-4 py-3 rounded-xl text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-mono mb-2" style={{ color: "var(--text-muted)" }}>
                                    Message / Opportunity Details
                                </label>
                                <textarea
                                    rows="5"
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Share details about your PHP/Laravel web developer role or project..."
                                    className="theme-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="theme-btn-solid w-full py-3.5 px-6 rounded-xl disabled:opacity-60 font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {status === "sending" ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
                                    </>
                                ) : status === "sent" ? (
                                    <>
                                        <Check className="w-4 h-4" /> Message Sent Successfully!
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" /> Send Message
                                    </>
                                )}
                            </button>

                            {status === "error" && (
                                <p className="text-xs text-center font-mono" style={{ color: "var(--c-bright)" }}>
                                    Could not send message. Please email directly at {DEVELOPER_INFO.email}.
                                </p>
                            )}
                        </form>
                    </div>
                </div>

                {/* Footer */}
                <footer
                    className="mt-20 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono"
                    style={{ borderColor: "var(--border-subtle)", color: "var(--text-soft)" }}
                >
                    <p>
                        © {new Date().getFullYear()} {DEVELOPER_INFO.name} • {DEVELOPER_INFO.location}
                    </p>
                    <div className="flex items-center gap-5">
                        <a href="tel:+917570966417" className="hover:underline" style={{ color: "var(--c-bright)" }}>
                            {DEVELOPER_INFO.phone}
                        </a>
                        <a href={`mailto:${DEVELOPER_INFO.email}`} className="hover:underline" style={{ color: "var(--c-bright)" }}>
                            {DEVELOPER_INFO.email}
                        </a>
                    </div>
                </footer>
            </div>
        </section>
    );
}
