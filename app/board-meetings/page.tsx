import type { Metadata } from "next";
import { connection } from "next/server";
import MeetingSchedule from "@/components/meetings/MeetingSchedule";
import { siteConfig } from "@/config/site";
import { getAgendaHref, getBoardAgendasByYear } from "@/data/board-agendas";
import { getDefaultMeetingYear } from "@/data/board-meetings";

export const metadata: Metadata = {
  title: "Board Meetings",
  description: "Browse Plato Township Board meeting schedules and published agendas by year, and find meeting times and location.",
};

const agendaDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export default async function BoardMeetingsPage() {
  // Choose the current Chicago year at request time, rather than build time.
  await connection();

  return (
    <main>
      <header className="bg-(--navy) py-16 text-white sm:py-20">
        <div className="mx-auto max-w-(--container-width) px-6">
          <h1 className="font-heading text-5xl font-medium uppercase leading-[0.96] sm:text-7xl">
            Board Meetings
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
            Schedule and location information for Plato Township public meetings.
          </p>
        </div>
      </header>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-(--container-width) px-6">
          <div className="grid border border-(--line) sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-(--line) p-5 sm:border-r lg:border-b-0">
              <p className="text-sm font-semibold text-(--ink-muted)">Regular schedule</p>
              <p className="mt-2 text-lg font-semibold text-(--navy)">Fourth Tuesday monthly</p>
            </div>
            <div className="border-b border-(--line) p-5 lg:border-b-0 lg:border-r">
              <p className="text-sm font-semibold text-(--ink-muted)">Meeting time</p>
              <p className="mt-2 text-lg font-semibold text-(--navy)">6:00 PM</p>
            </div>
            <div className="border-b border-(--line) p-5 sm:border-r sm:border-b-0">
              <p className="text-sm font-semibold text-(--ink-muted)">Location</p>
              <p className="mt-2 text-lg font-semibold text-(--navy)">Plato Township Hall</p>
            </div>
            <div className="p-5">
              <p className="text-sm font-semibold text-(--ink-muted)">Address</p>
              <a className="mt-2 inline-flex min-h-11 items-center py-1 text-lg font-semibold text-(--navy) underline decoration-(--red)/40 underline-offset-4 hover:text-(--red)" href={siteConfig.contact.mapUrl} target="_blank" rel="noreferrer">
                <span>10N924 Rippburger Rd<br />Elgin, IL 60124</span>
              </a>
            </div>
          </div>

          <MeetingSchedule initialYear={getDefaultMeetingYear(new Date())} />
        </div>
      </section>

      <section aria-labelledby="meeting-agendas-heading" className="border-t border-(--line) bg-(--mist) py-14 sm:py-16">
        <div className="mx-auto max-w-(--container-width) px-6">
          <h2 id="meeting-agendas-heading" className="text-3xl font-semibold tracking-tight text-(--navy)">
            Meeting Agendas
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-(--ink-muted)">
            Browse published agendas by year. Agendas remain available here after each meeting.
            Select a meeting date to open its PDF in a new tab.
          </p>
          <div className="mt-8 space-y-4">
            {getBoardAgendasByYear().map((group, index) => (
              <details key={group.year} open={index === 0} className="border border-(--line) bg-white">
                <summary className="min-h-11 cursor-pointer px-5 py-4 text-xl font-semibold text-(--navy) marker:text-(--red) hover:text-(--red) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--red)">
                  {group.year} Agendas
                  <span className="ml-3 text-sm font-normal text-(--ink-muted)">
                    ({group.documents.length})
                  </span>
                </summary>
                <ul className="border-t border-(--line) px-5">
                  {group.documents.map((agenda) => {
                    const date = agendaDateFormatter.format(new Date(`${agenda.isoDate}T00:00:00Z`));

                    return (
                      <li key={agenda.filename} className="grid gap-3 border-b border-(--line) py-5 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center">
                        <div>
                          <h3 className="text-lg font-semibold text-(--navy)">
                            <time dateTime={agenda.isoDate}>{date}</time>
                          </h3>
                          {agenda.description && (
                            <p className="mt-1 text-sm font-semibold text-(--red-dark)">{agenda.description}</p>
                          )}
                        </div>
                        <a
                          href={getAgendaHref(agenda.filename)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 w-fit items-center border border-(--navy) px-4 py-2.5 text-sm font-semibold text-(--navy) transition hover:bg-(--navy) hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--red)"
                        >
                          View Agenda (PDF)
                          <span className="sr-only"> for {date} (opens in a new tab)</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
