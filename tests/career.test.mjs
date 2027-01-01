import assert from "node:assert/strict";
import test from "node:test";
import { education, workExperience } from "../src/data/career.ts";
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
  assert.equal(currentEmployer.phases[0].period.start.dateTime, "2023");
  assert.equal(currentEmployer.phases[0].period.end, "present");
  assert.deepEqual(
    earlierEmployer.phases.map(({ status }) => status),
    ["Internship"],
  );
});

test("the undergraduate program is ongoing and the earlier education has an end date", () => {
  const [university, vocationalSchool] = education;
  assert.equal(university.period.start.dateTime, "2023-09");
  assert.equal(university.period.end, "present");
  assert.match(university.program, /in progress/i);
  assert.equal(vocationalSchool.period.end.dateTime, "2022-06");
});
