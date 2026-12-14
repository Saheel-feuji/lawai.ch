"use client";

import { FadeUp, SplitText } from "@/components/reveal";
import { lines, resolvePhoto, type ContactData, type ContactQuery, type LiveContent } from "@/content/types";
import { cn } from "@/lib/cn";
import { Live } from "@/lib/live";
import { editable } from "@/lib/tina";
import { ContactForm } from "./contact-form";
import { ContactVisual } from "./contact-visual";

type Extra = { photoAlt: string; email: string };

/** The Kontakt page. Inside the admin preview the content updates live while typing. */
export function ContactView({ content, ...extra }: Extra & { content: LiveContent<ContactQuery> }) {
  return <Live content={content}>{({ contact }) => <ContactPage contact={contact} {...extra} />}</Live>;
}

function ContactPage({ contact, photoAlt, email }: Extra & { contact: ContactData }) {  const titleLines = lines(contact.titleLines);

  return (
    <section data-section-theme="dark" className="relative grid min-h-svh bg-ink text-cream lg:grid-cols-2">
      <ContactVisual image={resolvePhoto(contact.photo, photoAlt)} field={editable(contact, "photo")} />

      <div className="container-x flex min-w-0 flex-col justify-center pt-14 pb-[14vh] lg:px-[5.5vw] lg:pt-44">
        {titleLines.length > 0 && (
          <h1 className="text-display lg:text-[clamp(3.5rem,1.4rem+4.4vw,8rem)]">
            {titleLines.map((line, position) => (
              <span key={line.index} data-tina-field={editable(contact, "titleLines", line.index)} className="block">
                <SplitText
                  as="span"
                  text={line.text}
                  delay={0.35 + position * 0.15}
                  // Every second line is italic, like "Kontaktiere / mich".
                  className={cn("block", position % 2 === 1 && "italic")}
                />
              </span>
            ))}
          </h1>
        )}
        {contact.lead && (
          <FadeUp delay={0.5}>
            <p
              data-tina-field={editable(contact, "lead")}
              className="mt-8 font-serif text-[clamp(1.5rem,1.1rem+1.2vw,2.4rem)] text-cream/70 italic"
            >
              {contact.lead}
            </p>
          </FadeUp>
        )}
        <FadeUp delay={0.65}>
          <ContactForm
            email={email}
            fields={{
              name: contact.fields?.name || "Name",
              email: contact.fields?.email || "Email",
              subject: contact.fields?.subject || "Betreff",
              message: contact.fields?.message || "Nachricht",
            }}
            messages={{
              nameMissing: contact.messages?.nameMissing || "Bitte gib deinen Namen ein.",
              emailInvalid: contact.messages?.emailInvalid || "Bitte gib eine gültige E-Mail-Adresse ein.",
              mailAppOpened: contact.messages?.mailAppOpened || "",
              sent: contact.messages?.sent || "",
              failed: contact.messages?.failed || "",
            }}
            submit={contact.submit || "Send"}
            fieldsField={editable(contact, "fields")}
            submitField={editable(contact, "submit")}
            className="mt-16"
          />
        </FadeUp>
      </div>
    </section>
  );
}
