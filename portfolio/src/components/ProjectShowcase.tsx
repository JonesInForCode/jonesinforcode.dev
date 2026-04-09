import React from 'react';
import styled from 'styled-components';

const ShowcaseContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const ProjectCard = styled.div`
  background: var(--card-bg, #ffffff);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06));
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05));
  }
`;

const PreviewWrapper = styled.div`
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 Aspect Ratio */
  overflow: hidden;
  background-color: var(--light-accent);
  border-bottom: 1px solid rgba(0,0,0,0.05);
`;

const PreviewIframe = styled.iframe`
  position: absolute;
  top: 0;
  left: 0;
  width: 200%;
  height: 200%;
  transform: scale(0.5);
  transform-origin: top left;
  border: none;
  pointer-events: none; /* Prevent interacting with iframe directly in preview */
`;

const ContentWrapper = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--dark);
`;

const ProjectDescription = styled.p`
  color: var(--mid);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
  flex-grow: 1;
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Tag = styled.span`
  background-color: var(--light-accent);
  color: var(--dark);
  font-size: 0.75rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 500;
`;

const ActionLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`;

const ActionLink = styled.a`
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--primary);
  display: flex;
  align-items: center;
  gap: 0.25rem;
  transition: color 0.2s;

  &:hover {
    color: var(--primary-dark);
  }
`;

// Placeholder Data
const projects = [
  {
    id: 1,
    title: "E-Commerce Storefront",
    description: "A modern e-commerce platform featuring dynamic product rendering, cart state management, and seamless checkout flow.",
    url: "https://example.com", // Replace with actual URL
    tags: ["React", "TypeScript", "Tailwind", "Redux"],
    repoLink: "#",
    liveLink: "#"
  },
  {
    id: 2,
    title: "Task Management Dashboard",
    description: "An intuitive kanban-style task manager built for productivity. Features drag-and-drop, real-time updates, and team collaboration.",
    url: "https://example.org", // Replace with actual URL
    tags: ["Next.js", "Node.js", "PostgreSQL", "Socket.io"],
    repoLink: "#",
    liveLink: "#"
  },
  {
    id: 3,
    title: "Weather Forecasting App",
    description: "A beautiful weather application that provides accurate forecasts, interactive maps, and detailed climate data using external APIs.",
    url: "https://example.net", // Replace with actual URL
    tags: ["Vue.js", "Chart.js", "OpenWeather API", "CSS Modules"],
    repoLink: "#",
    liveLink: "#"
  }
];

const ProjectShowcase: React.FC = () => {
  return (
    <ShowcaseContainer>
      {projects.map((project) => (
        <ProjectCard key={project.id}>
          <PreviewWrapper>
            {/* The iframe serves as a visual preview. Setting src to the project URL. */}
            <PreviewIframe
              src={project.url}
              title={`${project.title} preview`}
              scrolling="no"
              tabIndex={-1}
              sandbox="allow-scripts allow-same-origin"
            />
          </PreviewWrapper>
          <ContentWrapper>
            <ProjectTitle>{project.title}</ProjectTitle>
            <ProjectDescription>{project.description}</ProjectDescription>
            <TagContainer>
              {project.tags.map(tag => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </TagContainer>
            <ActionLinks>
              <ActionLink href={project.liveLink} target="_blank" rel="noopener noreferrer">
                Live Site
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </ActionLink>
              <ActionLink href={project.repoLink} target="_blank" rel="noopener noreferrer">
                Source Code
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </ActionLink>
            </ActionLinks>
          </ContentWrapper>
        </ProjectCard>
      ))}
    </ShowcaseContainer>
  );
};

export default ProjectShowcase;
