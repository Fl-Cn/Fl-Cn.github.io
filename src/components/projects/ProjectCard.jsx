import "./ProjectCard.css";
import ImageCarousel from "../common/ImageCarousel";

export default function ProjectCard({
    title,
    description,
    date,
    images,
    technologies = [],
    github,
}) {
    return (
        <div className={`project-card ${images.length ? "with-images" : "without-images"}`}>

            {images.length > 0 && (
                <div className="project-media">
                    <ImageCarousel images={images} />
                </div>
            )}

            <div className="project-content">
                <div className="project-header">
                    <h2 className="project-title">{title}</h2>

                    <div className="project-meta">
                        <span className="project-date">{date}</span>

                        {github && (
                            <a
                                className="project-link"
                                href={github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </a>
                        )}
                    </div>
                </div>

                {technologies.length > 0 && (
                    <div className="project-tech">
                        {technologies.map((tech) => (
                            <span key={tech} className="tech-badge">
                                {tech}
                            </span>
                        ))}
                    </div>
                )}

                {/* <div className="project-description">
                    {description}
                </div> */}

                <div className="project-description">

                    <h4 className="project-section-title">
                        Description
                    </h4>

                    <p className="project-description-text">
                        {description.text}
                    </p>

                    {description.highlights?.length > 0 && (
                        <>
                            <h4 className="project-section-title">
                                Highlights
                            </h4>

                            <ul className="project-highlights">
                                {description.highlights.map((highlight) => (
                                    <li key={highlight}>
                                        {highlight}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                </div>

                <div className="project-footer" />
            </div>

        </div>
    );
}