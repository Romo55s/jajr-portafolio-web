"use client";

import { useId, useState, type FormEventHandler } from "react";
import { motion, useReducedMotion } from "motion/react";
import VerticalCutReveal from "./fancy/text/vertical-cut-reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact7({ onSubmit }: { onSubmit: FormEventHandler<HTMLFormElement> }) {
  const id = useId();
  const reduce = useReducedMotion();
  const [formValues, setFormValues] = useState({ service: "", business: "", note: "" });
  const y = reduce ? 0 : 18;
  const canSubmit = Boolean(formValues.service && formValues.business.trim() && formValues.note.trim());

  return (
    <section id="contacto" data-video-tone="dark" className="workwall__contact-section relative w-full overflow-hidden bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28 dark:bg-neutral-950" aria-labelledby={`${id}-title`}>
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-24">
        <div className="workwall__contact-copy">
          <motion.p
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease }}
            className="workwall__eyebrow"
          >
            HABLEMOS DE TU NEGOCIO
          </motion.p>
          <motion.h2
            id={`${id}-title`}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
          >
            <VerticalCutReveal
              autoStart={false}
              revealOnView
              staggerDuration={0.035}
              transition={{ type: "spring", stiffness: 190, damping: 24 }}
            >
            ¿Qué quieres que hagan tus clientes?
            </VerticalCutReveal>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
          >
            Cuéntame qué vendes o qué servicio das y vemos cómo facilitarles el siguiente paso.
          </motion.p>
        </div>

        <motion.form
          initial={{ opacity: 0, y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease, delay: 0.12 }}
          onSubmit={onSubmit}
          className="workwall__form flex w-full flex-col gap-5 border border-neutral-200 bg-neutral-50 p-6 text-left dark:border-neutral-800 dark:bg-neutral-900 sm:p-8"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-service`}>¿Qué servicio necesitas?</label>
            <select
              id={`${id}-service`}
              name="service"
              value={formValues.service}
              onChange={(event) => setFormValues({ ...formValues, service: event.currentTarget.value })}
              required
            >
              <option value="" disabled>Selecciona un servicio</option>
              <option>Menú digital</option>
              <option>Landing de servicios</option>
              <option>Menú digital + landing</option>
              <option>Otro proyecto</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-business`}>Nombre del negocio</label>
            <input
              id={`${id}-business`}
              name="business"
              autoComplete="organization"
              maxLength={80}
              value={formValues.business}
              onChange={(event) => setFormValues({ ...formValues, business: event.currentTarget.value })}
              required
              onInput={(event) => event.currentTarget.setCustomValidity('')}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-note`}>¿Qué te gustaría resolver?</label>
            <textarea
              id={`${id}-note`}
              name="note"
              rows={4}
              maxLength={300}
              value={formValues.note}
              onChange={(event) => setFormValues({ ...formValues, note: event.currentTarget.value })}
              required
              onInput={(event) => event.currentTarget.setCustomValidity('')}
            />
          </div>
          <div className="flex flex-col items-start gap-3 pt-1">
            <button type="submit" className="workwall__submit" disabled={!canSubmit}>
              <span className="workwall__submit-content">
                <svg className="whatsapp-icon" data-brand-icon="whatsapp" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.768.967-.94 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.041 1.016-1.041 2.479s1.066 2.875 1.214 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.711.226 1.359.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.889-9.884 2.642 0 5.126 1.03 6.99 2.896a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.886-9.889 9.886m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.89c0 2.096.547 4.143 1.588 5.947L.057 24l6.304-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.892a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Enviar mensaje
              </span>
              <span className="workwall__submit-arrow" aria-hidden="true">↗</span>
            </button>
            <p className="workwall__form-note">
              WhatsApp se abrirá con tu mensaje listo. Revísalo antes de enviarlo; tú decides si lo mandas. No incluyas información privada.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
