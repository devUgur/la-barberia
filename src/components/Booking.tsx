"use client";

import { type FormEvent, useId, useRef, useState } from "react";

import { BarberPole } from "@/src/components/BarberPole";
import { services, shop } from "@/src/content/shop";
import { bookableDays, dayLabel, hoursOn, openingStatus, timesOn } from "@/src/lib/schedule";
import { useShopTime } from "@/src/lib/useShopTime";

type Field = "day" | "time" | "name" | "contact";
const FIELDS: readonly Field[] = ["day", "time", "name", "contact"];

/** A phone number or an e-mail address; loose on purpose, a person reads it. */
const reachable = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) || /^[+\d][\d\s/()-]{5,}$/.test(text);

/**
 * The price board and the appointment request are one form: choosing a line on the board is its first step.
 * Nothing is sent in this demo, and the times come from the opening hours, not from a calendar.
 */
export function Booking() {
  const id = useId();
  const now = useShopTime();
  const status = now ? openingStatus(now) : null;
  const days = now ? bookableDays(now) : [];

  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  const [pickedTime, setPickedTime] = useState<string | null>(null);
  const [person, setPerson] = useState({ name: "", contact: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [confirmed, setConfirmed] = useState<{ title: string; text: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const service = services.find((entry) => entry.id === serviceId);
  // A day or time that has passed while the page was open is no longer a choice.
  const day = pickedDay && days.includes(pickedDay) ? pickedDay : null;
  const times = day && now ? timesOn(day, now) : [];
  const time = pickedTime && times.includes(pickedTime) ? pickedTime : null;

  const clear = (...fields: Field[]) => setErrors((before) => Object.fromEntries(Object.entries(before).filter(([key]) => !fields.includes(key as Field))));

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Partial<Record<Field, string>> = {};
    if (!day) found.day = "Wähle einen Tag.";
    else if (!time) found.time = "Wähle eine Uhrzeit.";
    if (person.name.trim().length < 2) found.name = "Trag deinen Namen ein.";
    if (!reachable(person.contact.trim())) found.contact = "Trag eine Telefonnummer oder E-Mail-Adresse ein.";
    setErrors(found);
    const first = FIELDS.find((key) => found[key]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else if (service && day && time) {
      setConfirmed({ title: `${hoursOn(day).day}, ${time} Uhr`, text: `${service.name} ${service.description} am ${dayLabel(day)}, ${service.price} €` });
    }
  }

  const error = (key: Field) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-2 font-medium text-pole-red">
        {errors[key]}
      </p>
    ) : null;
  const describedBy = (key: Field) => (errors[key] ? `${id}-${key}-error` : undefined);

  const field = (key: "name" | "contact", label: string, autoComplete?: string) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="font-semibold">
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        name={key}
        type="text"
        autoComplete={autoComplete}
        required
        value={person[key]}
        onChange={(event) => {
          setPerson({ ...person, [key]: event.target.value });
          clear(key);
        }}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={describedBy(key)}
        className="mt-2 block min-h-13 w-full border-2 border-bottle bg-white px-3 text-lg aria-[invalid=true]:border-pole-red"
      />
      {error(key)}
    </div>
  );

  return (
    <form method="post" ref={form} noValidate onSubmit={onSubmit}>
      <section className="bg-bottle text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-[2rem_1fr] gap-5 px-5 pb-12 pt-4 sm:grid-cols-[5rem_1fr] sm:gap-12 sm:px-8 sm:pb-20 sm:pt-8">
          <BarberPole />
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(2.5rem,9vw,6rem)] leading-[0.95]">Haare, Bart oder alles ab</h1>
            <p className="mt-5 min-h-7 text-lg" aria-live="polite">
              {status ? (
                <>
                  <span aria-hidden="true" className={`mr-2.5 inline-block size-3 rounded-full ${status.open ? "bg-open" : "border-2 border-white"}`} />
                  {status.text}
                </>
              ) : (
                shop.kind
              )}
            </p>

            <fieldset className="mt-8 sm:mt-10">
              <legend className="sr-only">Leistung wählen</legend>
              {services.map((entry) => (
                <label key={entry.id} className="board-line">
                  <input
                    type="radio"
                    name="service"
                    value={entry.id}
                    checked={entry.id === serviceId}
                    onChange={() => {
                      setServiceId(entry.id);
                      setConfirmed(null);
                    }}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className="board-mark" />
                  <span className="min-w-0 flex-1">
                    <span className="board-text">{entry.name}</span> <span className="block text-foam sm:ml-1 sm:inline sm:text-xl">{entry.description}</span>
                  </span>
                  <span className="board-text whitespace-nowrap">{entry.price} €</span>
                </label>
              ))}
            </fieldset>

            <a href="#termin" className="button mt-8 bg-pole-red text-white hover:bg-pole-red-deep">
              Termin aussuchen
            </a>
          </div>
        </div>
      </section>

      <section id="termin" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {confirmed ? (
          <div className="max-w-2xl border-2 border-bottle p-6 sm:p-10">
            <h2
              ref={(element) => {
                element?.focus();
              }}
              tabIndex={-1}
              className="font-display text-4xl outline-none sm:text-5xl"
            >
              {confirmed.title}
            </h2>
            <p className="mt-3 text-xl">{confirmed.text}</p>
            <p className="mt-6">
              Das ist eine Demo: Die Anfrage wurde weder gesendet noch gespeichert. Auf einer echten Seite bekäme sie jetzt der Laden und würde
              den Termin bestätigen.
            </p>
            <button type="button" onClick={() => setConfirmed(null)} className="button mt-8 bg-bottle text-white hover:bg-ink">
              Termin ändern
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-display text-4xl sm:text-5xl">Termin anfragen</h2>
            <p className="mt-3 text-lg" aria-live="polite">
              {service ? `${service.name} ${service.description} für ${service.price} €` : null}
              {day ? `, ${hoursOn(day).day}, ${dayLabel(day)}` : null}
              {time ? ` um ${time} Uhr` : null}
            </p>

            <div className="mt-10 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="grid content-start gap-10">
                <fieldset aria-describedby={describedBy("day")}>
                  <legend className="text-xl font-semibold">Tag</legend>
                  <noscript>
                    <p className="mt-3">Die Terminauswahl braucht JavaScript. Die Öffnungszeiten stehen weiter unten.</p>
                  </noscript>
                  <div className="mt-4 grid min-h-20 grid-cols-3 gap-2 sm:grid-cols-6">
                    {days.map((date) => (
                      <label key={date} className="choice flex-col py-3">
                        <input
                          type="radio"
                          name="day"
                          value={date}
                          checked={date === day}
                          onChange={() => {
                            setPickedDay(date);
                            setPickedTime(null);
                            clear("day", "time");
                          }}
                          className="sr-only"
                        />
                        <span className="text-xl font-bold">{date === now?.date ? "Heute" : hoursOn(date).short}</span>
                        <span>{dayLabel(date, "short")}</span>
                      </label>
                    ))}
                  </div>
                  {error("day")}
                </fieldset>

                {day ? (
                  <fieldset aria-describedby={describedBy("time")}>
                    <legend className="text-xl font-semibold">Uhrzeit am {hoursOn(day).day}</legend>
                    <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {times.map((entry) => (
                        <label key={entry} className="choice">
                          <input
                            type="radio"
                            name="time"
                            value={entry}
                            checked={entry === time}
                            onChange={() => {
                              setPickedTime(entry);
                              clear("time");
                            }}
                            className="sr-only"
                          />
                          <span className="text-lg font-semibold tabular-nums">{entry}</span>
                        </label>
                      ))}
                    </div>
                    {error("time")}
                    <p className="mt-3 text-muted">Beispielzeiten nach den Öffnungszeiten. Welche davon frei sind, weiß die Demo nicht.</p>
                  </fieldset>
                ) : null}
              </div>

              <div className="grid content-start gap-6">
                {field("name", "Dein Name", "name")}
                {field("contact", "Telefon oder E-Mail")}
                <button type="submit" className="button w-full bg-pole-red text-white hover:bg-pole-red-deep">
                  Termin anfragen
                </button>
                <p className="text-muted">In dieser Demo wird nichts gesendet.</p>
              </div>
            </div>
          </>
        )}
      </section>
    </form>
  );
}
