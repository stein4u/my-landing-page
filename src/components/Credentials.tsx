import { credentials } from '../content/site'
import { Reveal } from './Reveal'

export function Credentials() {
  return (
    <section className="section" id="credentials" aria-labelledby="credentials-title">
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">{credentials.label}</p>
          <h2 className="section-title" id="credentials-title">
            {credentials.title}
          </h2>
        </Reveal>

        <Reveal className="cred-block">
          <h3>Awards</h3>
          <ul className="cred-list">
            {credentials.awards.map((award) => (
              <li key={award.title}>
                <strong>{award.title}</strong>
                <span>
                  {award.issuer} · {award.year}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="cred-block">
          <h3>Patents</h3>
          <ul className="cred-list">
            {credentials.patents.map((patent) => (
              <li key={patent.id}>
                <strong>{patent.title}</strong>
                <span>{patent.id}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="cred-block">
          <h3>Publications</h3>
          <ul className="cred-list">
            {credentials.publications.map((pub) => (
              <li key={pub.title}>
                <strong>{pub.title}</strong>
                <span>{pub.detail}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="cred-block">
          <h3>Skills</h3>
          <ul className="skills">
            {credentials.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
