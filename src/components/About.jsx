import { Layers, Server, Database, Code2 } from "lucide-react";

export default function About() {
    const pillars = [
        {
            icon: Code2,
            title: "Responsive Front-End",
            desc: "Structured HTML5 & CSS3 layouts with Flexbox, Bootstrap, JavaScript form validation, DOM manipulation, and interactive pages."
        },
        {
            icon: Server,
            title: "PHP & Server-Side Logic",
            desc: "Server-side PHP scripting for form handling, sessions, user registration & login authentication, and CRUD workflows."
        },
        {
            icon: Layers,
            title: "Laravel MVC Architecture",
            desc: "Hands-on experience with routing, controllers, models, migrations, middleware, Blade templates, and validation."
        },
        {
            icon: Database,
            title: "MySQL & Database Connectivity",
            desc: "Database and table creation, SQL queries, joins, and reliable PHP/Laravel database integration with XAMPP & phpMyAdmin."
        }
    ];

    return (
        <section id="about" className="py-24 relative border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="max-w-6xl mx-auto px-5">
                <div className="max-w-2xl mb-14">
                    <span className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--c-primary)" }}>
                        01 // Career Objective &amp; Engineering Focus
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ color: "var(--c-tint)" }}>
                        Building Full-Stack Web Applications with PHP, Laravel &amp; MySQL
                    </h2>
                    <p className="mt-4 leading-relaxed" style={{ color: "var(--text-soft)" }}>
                        Backed by a 6-month apprenticeship at Digicoder Pvt. Ltd., Lucknow, I build responsive front-end interfaces and database-driven PHP/Laravel web applications with clean CRUD, authentication, and dashboard workflows.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pillars.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.title} className="glass-card rounded-2xl p-6 group">
                                <div
                                    className="w-12 h-12 rounded-xl border flex items-center justify-center mb-5 group-hover:scale-110 transition-all"
                                    style={{
                                        backgroundColor: "color-mix(in srgb, var(--c-primary) 14%, transparent)",
                                        borderColor: "color-mix(in srgb, var(--c-primary) 30%, transparent)"
                                    }}
                                >
                                    <Icon className="w-6 h-6" style={{ color: "var(--c-bright)" }} />
                                </div>
                                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--c-tint)" }}>
                                    {item.title}
                                </h3>
                                <p className="text-sm leading-relaxed" style={{ color: "var(--text-soft)" }}>
                                    {item.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
