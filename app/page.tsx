import type { CSSProperties, ReactNode } from "react";
import Art from "@/components/Art";
import ClusterDemo from "@/components/ClusterDemo";
import JanusDemo from "@/components/JanusDemo";
import Night from "@/components/Night";
import RetryDemo from "@/components/RetryDemo";
import Screens from "@/components/Screens";
import { facts, journey, others, profile, services, stories } from "@/lib/data";

const mail = `mailto:${profile.email}`;

function Facts({ list }: { list: { title: string; text: string }[] }) {
  return (
    <div className="facts">
      {list.map((fact) => <div key={fact.title}><h3>{fact.title}</h3><p>{fact.text}</p></div>)}
    </div>
  );
}

function Story({ id, kind, name, title, repo, children, demo }: { id: string; kind: string; name: string; title: string; repo: string; children: ReactNode; demo: ReactNode }) {
  return (
    <div className="story-head">
      <div className="story-text">
        <p className="kind">{name}, {kind}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="lead">{children}</p>
        <a className="link" href={repo}>Read the code<span className="hidden"> of {name}</span></a>
      </div>
      {demo}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#janus">Skip to the projects</a>

      <nav className="strip" aria-label="Sections">
        <a className="home" href="#top">{profile.name}</a>
        <ol>
          {stories.map((story) => <li key={story.id}><a href={`#${story.id}`}>{story.name}</a></li>)}
          <li><a href="#others">More projects</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ol>
        <span className="progress" aria-hidden="true" />
      </nav>

      <header className="hero" id="top">
        <Night />
        <div className="hero-text">
          <h1>Nacef Moula</h1>
          <p className="promise">I build software that keeps working when things go wrong.</p>
          <p className="about">{profile.title}. Final year at ESPRIT, Tunisia. Open to freelance work.</p>
          <p className="actions">
            <a className="button" href={mail}>Write to me</a>
            <a className="link" href={profile.github}>GitHub</a>
            <a className="link" href={profile.linkedin}>LinkedIn</a>
          </p>
        </div>
        <p className="credit">Tunis by night, drawn by Janus, my graduation project.</p>
      </header>

      <main>
        <section className="bad-days" aria-label="What I build for">
          {stories.map((story) => (
            <a key={story.id} href={`#${story.id}`} style={{ "--line": story.color } as CSSProperties}>{story.event}</a>
          ))}
          <p>Here are three of my projects on a bad day. Go ahead, try to break them.</p>
        </section>

        <section className="story janus" id="janus" aria-labelledby="janus-title">
          <Story id="janus" name="Janus" kind="my graduation project" title="The network goes down" repo="https://github.com/nacefmoula/janus" demo={<JanusDemo />}>
            Janus is ticketing for a public transport network: cards, passes, ticket checks and accounting. An inspector on a tram cannot wait for a signal. These are the real screens of the app, in French.
          </Story>
          <Facts list={facts.janus} />
        </section>

        <figure className="city">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/janus/city-relief.webp" width={1600} height={900} loading="lazy" alt="Greater Tunis in 3D by night: on each metro line, a colored wall rises with the number of passengers" />
          <figcaption>
            <strong>Ridership on the 3D model of Greater Tunis.</strong> The higher the wall, the more passengers. Demo data.
            <small>Map © OpenStreetMap contributors. Ground: modified Copernicus Sentinel data 2026. Buildings: Overture Maps.</small>
          </figcaption>
        </figure>

        <section className="riders" aria-labelledby="riders-title">
          <div>
            <h3 id="riders-title">The same network, in the passenger’s pocket</h3>
            <p>The second Android app shows the pass, the days left, the trips and the lines. A lost card is blocked in a few taps. In French and in Arabic, written from right to left.</p>
          </div>
          <div className="phones">
            {[["pass", "The passenger’s card, with 17 days left"], ["lines", "The map and the list of lines"], ["pass-arabic", "The same card in Arabic"]].map(([name, alt]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <div className="phone" key={name}><img src={`/janus/${name}.webp`} width={618} height={1373} loading="lazy" alt={alt} data-shown /></div>
            ))}
          </div>
        </section>

        <section className="story convoi" id="convoi" aria-labelledby="convoi-title">
          <Story id="convoi" name="Convoi" kind="built for a trucking company" title="Someone presses twice" repo="https://github.com/nacefmoula/convoi" demo={<RetryDemo />}>
            Convoi runs a trucking company, from the transport order to the paid invoice, with an app for drivers. On a mountain road, one driver presses the emergency button, sees nothing happen, and presses again.
          </Story>
          <Facts list={facts.convoi} />
          <Screens />
          <p className="note">The interface is in French. This public version has no company name, and all its data is made up.</p>
        </section>

        <section className="story nomad" id="nomad-lab" aria-labelledby="nomad-lab-title">
          <Story id="nomad-lab" name="Nomad Lab" kind="a private cloud on seven machines" title="A machine dies" repo="https://github.com/nacefmoula/cloud-platform-nomad-lab" demo={<ClusterDemo />}>
            Applications, databases, secrets and monitoring, without any cloud provider. Three machines take the decisions, others do the work, and each one can fail.
          </Story>
          <Facts list={facts.nomad} />
        </section>

        <section className="others" id="others" aria-labelledby="others-title">
          <h2 id="others-title">More projects</h2>
          <div>
            {others.map((project) => (
              <article key={project.id} style={{ "--panel": project.color, "--panel-ink": "#fff" } as CSSProperties}>
                <Art id={project.id} />
                <p className="kind">{project.tag}</p>
                <h3>{project.name}</h3>
                <p>{project.text}</p>
                <a className="link" href={project.repo}>Read the code<span className="hidden"> of {project.name}</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <h2 id="services-title">What I can do for you</h2>
          {services.map((service) => (
            <div key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <p className="tools">{service.tools}</p>
            </div>
          ))}
        </section>

        <section className="route" aria-labelledby="route-title">
          <h2 id="route-title">The route so far</h2>
          <ol>
            {journey.map((stop) => (
              <li key={stop.what}><span>{stop.when}</span><h3>{stop.what}</h3><p>{stop.text}</p></li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="contact" id="contact">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/janus/city-dawn.webp" width={1600} height={900} loading="lazy" alt="" />
        <div>
          <h2>What must never stop in your business?</h2>
          <p>Tell me in a few lines. I will tell you how I would build it.</p>
          <a className="mail" href={mail}>{profile.email}</a>
          <p className="actions">
            <a className="link" href={profile.linkedin}>LinkedIn</a>
            <a className="link" href={profile.github}>GitHub</a>
            <a className="link" href={`tel:${profile.phone.replace(/ /g, "")}`}>{profile.phone}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
