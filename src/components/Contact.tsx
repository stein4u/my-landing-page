import { contact, siteMeta, ui } from '../content/site'
import { pickLocale } from '../content/types'
import { useLanguage } from '../i18n/useLanguage'
import { Reveal } from './Reveal'

export function Contact() {
  const { locale } = useLanguage()
  const mailHref = `mailto:${siteMeta.email}`

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="section__inner">
        <Reveal>
          <p className="eyebrow">{contact.label}</p>
          <h2 className="section-title" id="contact-title">
            {contact.title}
          </h2>
          <p className="lede">{contact.body}</p>
          <div className="contact__links">
            <a className="btn" href={mailHref}>
              {pickLocale(ui.emailCta, locale)}
            </a>
            <a
              className="contact__link"
              href={siteMeta.linkedIn}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
