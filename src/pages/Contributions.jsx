import React from 'react';
import Header from '../components/ui/Header';
import Layout from '../components/layout/Layout';
import { siteData } from '../data/content';
import './Contributions.css';

const Contributions = () => {
    return (
        <Layout>
            <div className="contributions-page bg-white">
                <Header />

                <section className="contributions-content container" data-scroll-section>

                    <h1 className="page-title text-center uppercase">
                        {siteData.contributions.title}
                    </h1>

                    <div className="projects-list">
                        {siteData.contributions.projects.map((project) => (
                            <div key={project.id} className="project-item text-center">
                                <h2 className="project-title uppercase">
                                    {project.title}
                                </h2>
                                <p className="project-description">
                                    {project.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </section>
            </div>
        </Layout>
    );
};

export default Contributions;
