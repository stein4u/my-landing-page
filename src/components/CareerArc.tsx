import { careerArc } from '../content/site'
import { Reveal } from './Reveal'

export function CareerArc() {
  return (
    <section className="section" id="career" aria-labelledby="arc-title">
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">{careerArc.label}</p>
          <h2 className="section-title" id="arc-title">
            {careerArc.title}
          </h2>
          <p className="lede">{careerArc.intro}</p>
        </Reveal>

        <ol className="arc-list">
          {careerArc.nodes.map((node) => (
            <Reveal as="li" className="arc-item" key={node.title}>
              <p className="arc-item__period">{node.period}</p>
              <div className="arc-item__copy">
                <h3 className="arc-item__title">{node.title}</h3>
                <p className="arc-item__body">{node.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
