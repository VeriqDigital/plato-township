import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  boardAgendas,
  findAgendaByDate,
  getAgendaHref,
  getBoardAgendasByYear,
  sortBoardAgendas,
} from "../data/board-agendas.ts";
import { getDefaultMeetingYear, getUpcomingMeetings } from "../data/board-meetings.ts";

test("registered agendas have valid ISO dates, unique filenames, and existing PDFs", () => {
  assert(boardAgendas.length > 0);
  const filenames = new Set();
  const dates = new Set();

  for (const agenda of boardAgendas) {
    assert.match(agenda.isoDate, /^\d{4}-\d{2}-\d{2}$/);
    const date = new Date(`${agenda.isoDate}T00:00:00Z`);
    assert(Number.isFinite(date.getTime()), `invalid date: ${agenda.isoDate}`);
    assert.equal(date.toISOString().slice(0, 10), agenda.isoDate);
    assert(!filenames.has(agenda.filename), `duplicate filename: ${agenda.filename}`);
    assert(!dates.has(agenda.isoDate), `ambiguous agenda date: ${agenda.isoDate}`);
    filenames.add(agenda.filename);
    dates.add(agenda.isoDate);

    const href = getAgendaHref(agenda.filename);
    const pdf = readFileSync(new URL(`../public${href}`, import.meta.url));
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    assert.match(pdf.subarray(-1024).toString(), /%%EOF\s*$/);
  }
});

test("December 22 agenda is registered once and preserves the supplied original PDF", () => {
  const agenda = findAgendaByDate("2026-12-22");
  assert.deepEqual(agenda, {
    isoDate: "2026-12-22", filename: "2026-12-22-agenda.pdf",
  });
  assert.equal(boardAgendas.filter(({ isoDate }) => isoDate === agenda.isoDate).length, 1);
  assert.equal(getAgendaHref(agenda.filename), "/board-meeting-agendas/2026-12-22-agenda.pdf");
  const pdf = readFileSync(new URL(`../public${getAgendaHref(agenda.filename)}`, import.meta.url));
  // SHA-256 of the original supplied December 22nd 2026 Finial.pdf.
  assert.equal(createHash("sha256").update(pdf).digest("hex"),
    "8a7969487de95b74de12c4d0719444dda1fe0bc920a51648ac7902a95d2a7246");
});

test("lookup uses the exact ISO meeting date and omits unpublished agendas", () => {
  for (const agenda of boardAgendas) {
    assert.equal(findAgendaByDate(agenda.isoDate), agenda);
  }
  for (const date of ["9999-12-31", "December 22, 2026", ""]) {
    assert.equal(findAgendaByDate(date), undefined);
  }
});

const unorderedAgendas = [
  { isoDate: "2026-12-22", filename: "december.pdf" },
  { isoDate: "2027-01-26", filename: "january.pdf" },
  { isoDate: "2025-04-08", filename: "annual.pdf", description: "Annual Town Meeting" },
  { isoDate: "2027-02-23", filename: "february.pdf" },
  { isoDate: "2026-11-24", filename: "november.pdf" },
];

test("sorting is newest first without changing registry order or metadata", () => {
  const input = Object.freeze([...unorderedAgendas]);
  const result = sortBoardAgendas(input);
  assert.deepEqual(result.map(({ isoDate }) => isoDate), [
    "2027-02-23", "2027-01-26", "2026-12-22", "2026-11-24", "2025-04-08",
  ]);
  assert.deepEqual(input, unorderedAgendas);
  assert.equal(result.at(-1).description, "Annual Town Meeting");
  assert.deepEqual(sortBoardAgendas(), sortBoardAgendas(boardAgendas));
  assert.deepEqual(sortBoardAgendas([]), []);
});

test("grouping automatically places new years first and omits empty years", () => {
  const input = Object.freeze([...unorderedAgendas]);
  const groups = getBoardAgendasByYear(input);
  assert.deepEqual(groups.map(({ year }) => year), ["2027", "2026", "2025"]);
  assert.deepEqual(groups.map(({ documents }) => documents.map(({ isoDate }) => isoDate)), [
    ["2027-02-23", "2027-01-26"], ["2026-12-22", "2026-11-24"], ["2025-04-08"],
  ]);
  assert.deepEqual(input, unorderedAgendas);
  assert.deepEqual(getBoardAgendasByYear([]), []);
  assert.deepEqual(getBoardAgendasByYear([unorderedAgendas[0], unorderedAgendas[2]])
    .map(({ year }) => year), ["2026", "2025"]);
  assert.deepEqual(getBoardAgendasByYear(), getBoardAgendasByYear(boardAgendas));
});

test("PDF URLs encode special filename characters within the public agenda directory", () => {
  const filename = "Special meeting #1 & budget (final)?.pdf";
  const href = getAgendaHref(filename);
  assert.equal(href, `/board-meeting-agendas/${encodeURIComponent(filename)}`);
  const url = new URL(href, "https://example.com");
  assert.equal(url.search, "");
  assert.equal(url.hash, "");
  assert.equal(decodeURIComponent(url.pathname.split("/").at(-1)), filename);
  for (const invalid of ["", "agenda.txt", "../agenda.pdf", "..\\agenda.pdf", "/agenda.pdf", "https://example.com/agenda.pdf"]) {
    assert.throws(() => getAgendaHref(invalid), /PDF filenames without directory paths/);
  }
});

test("upcoming meetings receive only matching agendas through the full Chicago meeting date", () => {
  for (const timestamp of ["2026-12-17T12:00:00Z", "2026-12-23T05:59:59.999Z"]) {
    const meetings = getUpcomingMeetings(new Date(timestamp), 3);
    assert.deepEqual(meetings.map(({ isoDate }) => isoDate), ["2026-12-22", "2027-01-26", "2027-02-23"]);
    assert.equal(findAgendaByDate(meetings[0].isoDate)?.filename, "2026-12-22-agenda.pdf");
    for (const meeting of meetings) {
      const agenda = findAgendaByDate(meeting.isoDate);
      if (agenda) assert.equal(agenda.isoDate, meeting.isoDate);
    }
  }
  assert.equal(getUpcomingMeetings(new Date("2026-12-23T06:00:00Z"), 1)[0].isoDate, "2027-01-26");
});

test("December agendas remain archived when the Chicago calendar and schedule move into 2027", () => {
  const archive = getBoardAgendasByYear();
  for (const [timestamp, defaultYear] of [
    ["2027-01-01T05:59:59.999Z", 2026],
    ["2027-01-01T06:00:00Z", 2027],
    ["2027-07-01T05:00:00Z", 2027],
  ]) {
    const date = new Date(timestamp);
    assert.equal(getDefaultMeetingYear(date), defaultYear);
    assert(!getUpcomingMeetings(date).some(({ isoDate }) => isoDate === "2026-12-22"));
    assert.equal(findAgendaByDate("2026-12-22")?.filename, "2026-12-22-agenda.pdf");
    assert.deepEqual(getBoardAgendasByYear(), archive);
    assert(archive.find(({ year }) => year === "2026").documents
      .some(({ isoDate }) => isoDate === "2026-12-22"));
  }
});
