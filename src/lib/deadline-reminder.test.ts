import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildIcs,
  daysLeft,
  daysLeftLabel,
  deadlineStatus,
  isValidDateString,
  parseDocuments,
  parseStoredReminders,
  reminderShareText,
  sortReminders,
  type DeadlineReminder,
} from "./deadline-reminder";

const TODAY = "2026-12-23";

function reminder(partial: Partial<DeadlineReminder>): DeadlineReminder {
  return {
    id: "r1",
    name: "Test form",
    date: TODAY,
    note: "",
    documents: [],
    done: false,
    createdAt: 1,
    ...partial,
  };
}

describe("Sarkari Deadline Reminder", () => {
  it("counts whole days left, including overdue", () => {
    assert.equal(daysLeft("2026-12-23", TODAY), 0);
    assert.equal(daysLeft("2026-12-24", TODAY), 1);
    assert.equal(daysLeft("2027-01-02", TODAY), 10);
    assert.equal(daysLeft("2026-12-20", TODAY), -3);
  });

  it("classifies overdue / today / soon / upcoming / done", () => {
    assert.equal(deadlineStatus(reminder({ date: "2026-12-22" }), TODAY), "overdue");
    assert.equal(deadlineStatus(reminder({ date: "2026-12-23" }), TODAY), "today");
    assert.equal(deadlineStatus(reminder({ date: "2026-12-30" }), TODAY), "soon");
    assert.equal(deadlineStatus(reminder({ date: "2026-12-31" }), TODAY), "upcoming");
    assert.equal(deadlineStatus(reminder({ date: "2026-12-20", done: true }), TODAY), "done");
  });

  it("labels days left in plain English", () => {
    assert.match(daysLeftLabel(reminder({ date: "2026-12-23" }), TODAY), /Today is the last date/);
    assert.match(daysLeftLabel(reminder({ date: "2026-12-24" }), TODAY), /Tomorrow is the last date/);
    assert.match(daysLeftLabel(reminder({ date: "2027-01-02" }), TODAY), /10 days left/);
    assert.match(daysLeftLabel(reminder({ date: "2026-12-20" }), TODAY), /passed/);
  });

  it("sorts pending by date first, done last", () => {
    const sorted = sortReminders([
      reminder({ id: "done-old", date: "2026-12-01", done: true }),
      reminder({ id: "later", date: "2027-01-10" }),
      reminder({ id: "sooner", date: "2026-12-25" }),
    ]).map((r) => r.id);
    assert.deepEqual(sorted, ["sooner", "later", "done-old"]);
  });

  it("parses documents from lines/commas and de-duplicates", () => {
    assert.deepEqual(parseDocuments("Aadhaar card\nBank passbook, aadhaar card\n\nPhoto"), [
      "Aadhaar card",
      "Bank passbook",
      "Photo",
    ]);
  });

  it("validates date strings strictly", () => {
    assert.equal(isValidDateString("2026-12-23"), true);
    assert.equal(isValidDateString("2026-02-30"), false);
    assert.equal(isValidDateString("23-12-2026"), false);
    assert.equal(isValidDateString(""), false);
  });

  it("builds share text with name, date, documents and page link", () => {
    const text = reminderShareText(
      reminder({ name: "Scholarship form", date: "2026-12-30", documents: ["Marksheet"] }),
      TODAY,
    );
    assert.match(text, /Scholarship form/);
    assert.match(text, /Marksheet/);
    assert.match(text, /bharataisathi\.com\/deadline-reminder/);
  });

  it("builds an .ics all-day event ending the next day, with a 1-day-before alarm", () => {
    const ics = buildIcs(
      reminder({ name: "Form, test", date: "2026-12-31", documents: ["Photo"] }),
      new Date("2026-12-23T10:00:00Z"),
    );
    assert.match(ics, /DTSTART;VALUE=DATE:20261231/);
    assert.match(ics, /DTEND;VALUE=DATE:20270101/);
    assert.match(ics, /TRIGGER:-P1D/);
    assert.match(ics, /SUMMARY:Last date: Form\\, test/);
  });

  it("parses stored reminders and drops malformed entries", () => {
    const raw = JSON.stringify([
      reminder({ id: "ok" }),
      { id: "bad-date", name: "X", date: "2026-13-01" },
      { name: "no id", date: "2026-12-25" },
      "junk",
    ]);
    assert.deepEqual(
      parseStoredReminders(raw).map((r) => r.id),
      ["ok"],
    );
    assert.deepEqual(parseStoredReminders(null), []);
    assert.deepEqual(parseStoredReminders("not json"), []);
  });
});
