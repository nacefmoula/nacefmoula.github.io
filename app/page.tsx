import type { CSSProperties } from "react";
import Art from "@/components/Art";
import NetworkMap from "@/components/NetworkMap";
import { journey, profile, projects, services, tools } from "@/lib/data";

const mail = `mailto:${profile.email}`;

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">Skip to the projects</a>

      <header className="hero">
        <div className="stage">
          <div className="intro">
            <h1>Nacef<br />Moula</h1>
            <p className="lead">{profile.title}</p>
            <p className="about">Final year at ESPRIT, Tunisia. Open to freelance work.</p>
            <p className="actions">
              <a className="button" href={mail}>Write to me</a>
              <a className="link" href={profile.github}>GitHub</a>
              <a className="link" href={profile.linkedin}>LinkedIn</a>
            </p>
          </div>
          <NetworkMap />
        </div>
      </header>

      <main>
        <div id="projects" className="panels">
          {projects.map((project) => (
            <section key={project.id} id={project.id} className="panel" aria-labelledby={`${project.id}-title`}
              style={{ "--panel": project.color, "--panel-ink": project.ink ?? "#ffffff" } as CSSProperties}>
              <div className="panel-text">
                <p className="tag">{project.tag}</p>
                <h2 id={`${project.id}-title`}>{project.name}</h2>
                <p className="summary">{project.summary}</p>
                <dl>
                  <div><dt>The problem</dt><dd>{project.problem}</dd></div>
                  <div><dt>What I built</dt><dd>{project.built}</dd></div>
                </dl>
                <p className="stack">{project.stack.join(", ")}</p>
                <a className="button" href={project.repo}>Open the code<span className="hidden"> of {project.name}</span></a>
              </div>
              <div className="panel-art"><Art id={project.id} /></div>
            </section>
          ))}
        </div>

        <section className="plain" aria-labelledby="services">
          <h2 id="services">What I can do for you</h2>
          <div className="services">
            {services.map((service) => (
              <div key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            ))}
          </div>
          <dl className="tools">
            {tools.map((group) => (
              <div key={group.name}><dt>{group.name}</dt><dd>{group.list}</dd></div>
            ))}
          </dl>
        </section>

        <section className="plain" aria-labelledby="journey">
          <h2 id="journey">The route so far</h2>
          <ol className="journey">
            {journey.map((stop) => (
              <li key={stop.what}>
                <span>{stop.when}</span>
                <h3>{stop.what}</h3>
                <p>{stop.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="contact" id="contact">
        <h2>Tell me what you need.</h2>
        <a className="mail" href={mail}>{profile.email}</a>
        <p>
          <a className="link" href={profile.linkedin}>LinkedIn</a>
          <a className="link" href={profile.github}>GitHub</a>
          <a className="link" href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a>
        </p>
      </footer>
    </>
  );
}
