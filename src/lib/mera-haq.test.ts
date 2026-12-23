import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { checkSchemes, SCHEMES, type HaqAnswers } from "./mera-haq";

const base: HaqAnswers = {
  state: "Punjab",
  ageGroup: "18-39",
  gender: "mahila",
  occupation: "kisan",
  income: "1-3",
  category: "general",
  land: "haan",
  house: "kachcha",
  special: "koi-nahi",
};

describe("Mera Haq Checker", () => {
  it("has 20 schemes, each with official https link and documents", () => {
    assert.equal(SCHEMES.length, 20);
    for (const scheme of SCHEMES) {
      assert.ok(scheme.officialUrl.startsWith("https://"));
      assert.ok(scheme.documents.length > 0);
    }
  });

  it("farmer with land and kachcha house gets PM Kisan and PM Awas", () => {
    const ids = checkSchemes(base).map((s) => s.id);
    assert.ok(ids.includes("pm-kisan"));
    assert.ok(ids.includes("pm-awas"));
    assert.ok(ids.length >= 5);
    assert.ok(ids.length <= 7);
  });

  it("senior citizen gets pension, student gets scholarship", () => {
    const senior = checkSchemes({ ...base, ageGroup: "60plus", occupation: "ghar" }).map(
      (s) => s.id,
    );
    assert.ok(senior.includes("budhapa-pension"));
    const student = checkSchemes({ ...base, occupation: "student", category: "sc" }).map(
      (s) => s.id,
    );
    assert.ok(student.includes("scholarship"));
  });
});
