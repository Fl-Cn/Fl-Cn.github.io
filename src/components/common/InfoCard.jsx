import CardShell from "./CardShell";
import "./InfoCard.css";
import { useState } from "react";

export default function InfoCard({ data, index }) {
    const pattern = index % 4; // alternating card patterns between 4 templates
    const sections = data.sections;
    const hasMultipleSections = sections.length > 1;

    const [active, setActive] = useState(0);

    const next = () => {
        setActive((prev) => (prev + 1) % sections.length);
    };

    const prev = () => {
        setActive((prev) =>
            prev === 0 ? sections.length - 1 : prev - 1
        );
    };

    const nextIndex = (active + 1) % sections.length;
    const prevIndex =
        active === 0 ? sections.length - 1 : active - 1;

    const nextLabel = sections[nextIndex].label;
    const prevLabel = sections[prevIndex].label;

    const section = sections[active];




    return (
        <CardShell
            className={`pattern-${pattern}`}
            title={data.title}
            subtitle={data.subtitle}
            meta={data.meta}
        >
            <div className="carousel-section">

                <div className="info-section">

                    <div className="section-header">

                        {hasMultipleSections ? (<>
                            <button onClick={prev} className="arrow left">
                                ← <span className="arrow-label">{prevLabel}</span>
                            </button>

                            <h4 className="info-section-title">
                                {section.label}
                            </h4>

                            <button onClick={next} className="arrow right">
                                <span className="arrow-label">{nextLabel}</span> →
                            </button>
                        </>) : (<h4 className="info-section-title">
                            {section.label}
                        </h4>)}

                    </div>

                    <ul className="info-list">
                        {section.items.map((item, index) => {
                            const lines = item.badge ?? [];

                            return (
                                <li key={item.id ?? index} className="info-item">

                                    <div className="info-media-slot">
                                        {item.media && <img className="info-media" src={item.media} alt="" />}
                                    </div>

                                    <div className="info-text">{item.text}</div>

                                    {lines.length > 0 && (
                                        <div className="info-badge-slot">
                                            <span className="info-badge">
                                                {lines.map((line, i) => (
                                                    <span key={i} className="badge-line">
                                                        {line}
                                                    </span>
                                                ))}
                                            </span>
                                        </div>
                                    )}

                                </li>
                            );
                        })}
                    </ul>

                </div>


            </div>
        </CardShell>
    );
}