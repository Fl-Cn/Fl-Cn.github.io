import { projects } from "../data/projects";
import ProjectCard from "../components/projects/ProjectCard";

export default function Projects() {
    // sort by most recent project date
    const sortedProjects = [...projects].sort((a, b) =>
        b.date.localeCompare(a.date)
    );
    return (

        <div>
            <p></p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: "1rem",
                    
                    
                }}
            >
                {sortedProjects.map((project) => (
                    <ProjectCard key={project.id} {...project} />
                ))}

            </div>

        </div>

    );
}