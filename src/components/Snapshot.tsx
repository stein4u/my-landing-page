import { snapshot } from '../content/site'
import { Reveal } from './Reveal'

export function Snapshot() {
  return (
    <section className="section snapshot" id="profile" aria-labelledby="snapshot-title">
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">{snapshot.label}</p>
          <div className="snapshot__grid">
            <div>
              <h2 className="section-title" id="snapshot-title">
                {snapshot.title}
              </h2>
              <p className="lede">{snapshot.body}</p>
            </div>
            <ul className="snapshot__signals">
              {snapshot.signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
