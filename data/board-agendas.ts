export type BoardAgendaDocument = {
  isoDate: string;
  filename: string;
  description?: string;
};

export type BoardAgendaYear = {
  year: string;
  documents: BoardAgendaDocument[];
};

// Retain published records here after their meetings have passed.
export const boardAgendas: BoardAgendaDocument[] = [
  { isoDate: "2026-12-22", filename: "2026-12-22-agenda.pdf" },
  { isoDate: "2026-11-24", filename: "2026-11-24-agenda.pdf" },
  { isoDate: "2026-10-27", filename: "2026-10-27-agenda.pdf" },
  { isoDate: "2026-09-22", filename: "2026-09-22-agenda.pdf" },
  { isoDate: "2026-08-25", filename: "2026-08-25-agenda.pdf" },
  { isoDate: "2026-07-28", filename: "2026-07-28-agenda.pdf" },
  { isoDate: "2026-06-23", filename: "2026-06-23-agenda.pdf" },
  { isoDate: "2026-05-26", filename: "2026-05-26-agenda.pdf" },
  { isoDate: "2026-04-28", filename: "2026-04-28-agenda.pdf" },
  { isoDate: "2026-03-24", filename: "2026-03-24-agenda.pdf" },
  { isoDate: "2026-02-24", filename: "2026-02-24-agenda.pdf" },
  { isoDate: "2026-01-27", filename: "2026-01-27-agenda.pdf" },
];

export const findAgendaByDate = (isoDate: string) =>
  boardAgendas.find((agenda) => agenda.isoDate === isoDate);

export const sortBoardAgendas = (
  agendas: readonly BoardAgendaDocument[] = boardAgendas,
) => [...agendas].sort((first, second) => second.isoDate.localeCompare(first.isoDate));

export const getBoardAgendasByYear = (
  agendas: readonly BoardAgendaDocument[] = boardAgendas,
): BoardAgendaYear[] => {
  const groups = new Map<string, BoardAgendaDocument[]>();

  for (const agenda of sortBoardAgendas(agendas)) {
    const year = agenda.isoDate.slice(0, 4);
    const documents = groups.get(year) ?? [];
    documents.push(agenda);
    groups.set(year, documents);
  }

  return [...groups].map(([year, documents]) => ({ year, documents }));
};

export const getAgendaHref = (filename: string) => {
  if (!/^[^/\\]+\.pdf$/i.test(filename)) {
    throw new Error("Agenda filenames must be PDF filenames without directory paths.");
  }

  return `/board-meeting-agendas/${encodeURIComponent(filename)}`;
};
