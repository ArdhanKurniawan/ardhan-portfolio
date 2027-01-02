import assert from "node:assert/strict";
import test from "node:test";
import {
  education,
  professionalTraining,
  workExperience,
} from "../src/data/career.ts";
import { profile } from "../src/data/profile.ts";

test("the current employer is shared with Home and early work is not full-time", () => {
  const [currentEmployer, earlierEmployer] = workExperience;
  assert.equal(currentEmployer.employer, profile.employer);
  assert.equal(
    workExperience.filter(
      ({ employer }) => employer.name === profile.employer.name,
    ).length,
    1,
  );
  assert.deepEqual(
    currentEmployer.phases.map(({ status }) => status),
    ["Full-time", "Part-time and probation", "Internship"],
  );
  assert.deepEqual(
    currentEmployer.phases.map(({ period }) => [
      period.start.dateTime,
      typeof period.end === "string" ? period.end : period.end?.dateTime,
    ]),
    [
      ["2023-04", "present"],
      ["2022-06", "2023-04"],
      ["2022-03", "2022-06"],
    ],
  );
  assert.deepEqual(
    earlierEmployer.phases.map(({ status }) => status),
    ["Internship"],
  );
  assert.equal(earlierEmployer.phases[0].period.start.dateTime, "2021-05");
  assert.equal(earlierEmployer.phases[0].period.end.dateTime, "2021-12");
});

test("the undergraduate program is ongoing and the earlier education has an end date", () => {
  const [university, vocationalSchool] = education;
  assert.equal(university.period.start.dateTime, "2023-09");
  assert.equal(university.period.end, "present");
  assert.match(university.program, /in progress/i);
  assert.equal(
    vocationalSchool.program,
    "Information Systems, Networks, and Applications",
  );
  assert.equal(vocationalSchool.period.end.dateTime, "2022-06");
});

test("training records identify the courses, providers, and years from the CV", () => {
  assert.deepEqual(
    professionalTraining.map(({ title, provider, year }) => [
      title,
      provider,
      year,
    ]),
    [
      ["CCNAv7: Introduction to Networks", "Cisco Networking Academy", 2024],
      ["Docker for DevOps", "ADINUSA", 2021],
      ["Linux System Administration", "ADINUSA", 2021],
    ],
  );
});
