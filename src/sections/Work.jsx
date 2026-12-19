import { ArrowUpRight } from 'lucide-react';
import { projects } from '../constants/index.js';

const Work = () => (
    <section className="work-section" id="work" aria-labelledby="work-title">
        <h2 className="section-title" id="work-title">Projects</h2>
        <div className="project-list">
            {projects.map(project => (
                <article key={project.title} className={`project ${project.benchmark ? 'project-featured' : ''}`}>
                    <div className="project-copy">
                        <h3>{project.title}</h3>
                        <p className="project-subtitle">{project.subtitle}</p>
                        {project.benchmark && (
                            <div className="benchmark-result">
                                <p><strong>{project.benchmark.passed}</strong> tasks passed</p>
                                <p><strong>{project.benchmark.savings}</strong> lower estimated inference cost</p>
                            </div>
                        )}
                        <p className="project-description">{project.description}</p>
                        <ul className="project-highlights">
                            {project.highlights.map(highlight => (
                                <li key={highlight.title}><strong>{highlight.title}.</strong> {highlight.text}</li>
                            ))}
                        </ul>
                        <ul className="project-stack" aria-label={`${project.title} technology stack`}>
                            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                        </ul>
                        {project.url && (
                            <a className="text-link" href={project.url}>
                                {project.linkLabel} <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                        )}
                    </div>
                    {project.image && (
                        <figure className={`project-media ${project.benchmark ? 'benchmark-media' : ''}`}>
                            <a href={project.image} aria-label={project.imageLinkLabel}>
                                <img
                                    src={project.image}
                                    alt={project.imageAlt}
                                    width={project.imageWidth}
                                    height={project.imageHeight}
                                    loading={project.benchmark ? 'eager' : 'lazy'}
                                />
                            </a>
                            <figcaption>{project.caption}</figcaption>
                        </figure>
                    )}
                </article>
            ))}
        </div>
    </section>
);

export default Work;
