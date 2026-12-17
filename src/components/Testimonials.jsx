import { Award, CheckCircle2, Code2, Database, Users } from "lucide-react";

export default function Testimonials() {
    const highlights = [
        {
            icon: Code2,
            title: "Frontend & UI Craft",
            subtitle: "HTML5 • CSS3 • Flexbox • JavaScript",
            text: "Builds structured web pages, responsive layouts, DOM interactions, and clean form validation for desktop and mobile users."
        },
        {
            icon: Database,
            title: "PHP, Laravel & MySQL",
            subtitle: "MVC • Sessions • Auth • CRUD Operations",
            text: "Trained at Digicoder Pvt. Ltd. in creating PHP scripts, Laravel MVC controllers/models/migrations, SQL joins, and registration/login dashboards."
        },
        {
            icon: Users,
            title: "Soft Skills & Collaboration",
            subtitle: "Quick Learner • Teamwork • Time Management",
            text: "Strong problem-solving mindset, willing to learn new technologies quickly, and fluent in both Hindi and English."
        }
    ];

    return (
        <section className="py-24 relative border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="max-w-6xl mx-auto px-5">
                <div className="max-w-2xl mb-12">
                    <span className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--c-bright)" }}>
                        Core Competencies &amp; Work Ethic
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ color: "var(--c-tint)" }}>
                        What I Bring to Your Development Team
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {highlights.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.title} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-5">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div
                                            className="w-10 h-10 rounded-xl border flex items-center justify-center"
                                            style={{
                                                backgroundColor: "color-mix(in srgb, var(--c-primary) 14%, transparent)",
                                                borderColor: "color-mix(in srgb, var(--c-primary) 30%, transparent)"
                                            }}
                                        >
                                            <Icon className="w-5 h-5" style={{ color: "var(--c-primary)" }} />
                                        </div>
                                        <Award className="w-5 h-5" style={{ color: "var(--c-bright)" }} />
                                    </div>
                                    <h3 className="text-lg font-bold" style={{ color: "var(--c-tint)" }}>
                                        {item.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                                        {item.text}
                                    </p>
                                </div>

                                <div className="pt-4 border-t flex items-center gap-2" style={{ borderColor: "var(--border-subtle)" }}>
                                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: "var(--c-primary)" }} />
                                    <p className="text-xs font-mono" style={{ color: "var(--c-bright)" }}>
                                        {item.subtitle}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
