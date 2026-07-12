import { useId, useState } from 'react'
import { selectedWork, storageRoots, ui } from '../content/site'
import { pickLocale } from '../content/types'
import { useLanguage } from '../i18n/useLanguage'
import { Reveal } from './Reveal'

export function SelectedWork() {
  const { locale } = useLanguage()
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">{selectedWork.label}</p>
          <h2 className="section-title" id="work-title">
            {selectedWork.title}
          </h2>
        </Reveal>

        <ul className="work-list">
          {selectedWork.items.map((item) => (
            <Reveal as="li" key={`${item.partner}-${item.title}`}>
              <article>
                <p className="work-item__partner">{item.partner}</p>
                <h3 className="work-item__title">{item.title}</h3>
                <p className="work-item__period">{item.period}</p>
                <p className="work-item__body">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="storage-roots">
          <button
            type="button"
            className="storage-roots__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <span>{pickLocale(ui.storageRootsToggle, locale)}</span>
            <span>{open ? pickLocale(ui.collapse, locale) : pickLocale(ui.expand, locale)}</span>
          </button>
          <div
            id={panelId}
            className="storage-roots__panel"
            hidden={!open}
          >
            <p className="storage-roots__summary">{storageRoots.summary}</p>
            {storageRoots.projects.map((project) => (
              <div className="storage-roots__item" key={project.title}>
                <h4>{project.title}</h4>
                <p>{project.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
