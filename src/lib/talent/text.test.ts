import assert from "node:assert/strict";
import { test } from "node:test";
import { applyTailoring, clientSafe, cvFacts, findContacts, firstName, normalisePhone, profileContent } from "./text.ts";

test("phone numbers become the form WhatsApp links need", () => {
  for (const v of ["077 123 4567", "+94 77 123 4567", "0094771234567", "771234567", "94771234567"]) {
    assert.equal(normalisePhone(v), "94771234567");
  }
  assert.equal(normalisePhone("+44 7700 900123"), "447700900123");
});

test("first name skips initials", () => {
  assert.equal(firstName("W. M. Kasun Perera"), "Kasun");
  assert.equal(firstName("Nimali Silva"), "Nimali");
});

test("client text loses contact details and surname, and keeps the rest", () => {
  const out = clientSafe(
    "I'm Kasun Perera. Mail kasun.p@gmail.com, call 077 123 4567 or +94-77-123-4567, see https://kasun.dev and linkedin.com/in/kasunp. Built APIs from 2019 to 2024 for 250000 users on Node.js.",
    "Kasun Perera",
  );
  for (const bad of ["Perera", "gmail", "4567", "kasun.dev", "linkedin"]) assert.ok(!out.includes(bad), `${bad} in: ${out}`);
  for (const good of ["I'm Kasun.", "2019 to 2024", "250000 users", "Node.js"]) assert.ok(out.includes(good), `${good} missing: ${out}`);
});

test("dates are not mistaken for phone numbers", () => {
  for (const d of ["01.2019-03.2021", "01 2019 - 03 2021", "2019-2024"]) assert.equal(clientSafe(d, "Kasun Perera"), d);
});

const profile = {
  id: "abcdef12-0000-4000-8000-000000000000", full_name: "Kasun Perera", headline: "Backend engineer",
  level: "Mid-level", years: 6, english: "Fluent", skills: ["Node.js", "PostgreSQL", "React"],
  summary: "Kasun Perera builds payment APIs.", education: "- BSc Engineering, University of Peradeniya\n",
  experience: [{ title: "Engineer", company: "ABC Bank", dates: "2019 to 2024", points: ["Built a payments API for 20000 users"] }],
  availability: "from", available_from: "2099-02-01", hours_per_week: 40, hourly_usd: 12, whatsapp: "94771234567",
};

test("the client CV has no private fields", () => {
  const c = profileContent(profile);
  assert.deepEqual(c.education, ["BSc Engineering, University of Peradeniya"]);
  const facts = cvFacts(profile);
  assert.equal(facts.ref, "SL-ABCDEF");
  assert.equal(facts.availability, "1 Feb 2099");
  assert.ok(!JSON.stringify([c, facts]).match(/Perera|9477|hourly/));
});

test("tailoring rewords, and rejects claims the profile doesn't support", () => {
  const base = profileContent(profile);
  const job = "Senior engineer needed. Must know Kubernetes, Node.js and PostgreSQL. 10 years.";
  const good = applyTailoring(base, {
    headline: "Backend engineer, Node.js and PostgreSQL", summary: "Builds payment APIs with Node.js and PostgreSQL.",
    skills: ["postgresql", "Kubernetes"], experience: [{ index: 0, points: ["Delivered a Node.js payments API used by 20000 users"] }],
  }, job);
  assert.equal(good.headline, "Backend engineer, Node.js and PostgreSQL");
  assert.equal(good.experience[0].points[0], "Delivered a Node.js payments API used by 20000 users");
  assert.deepEqual(good.skills, ["PostgreSQL", "Node.js", "React"]);

  const bad = applyTailoring(base, {
    headline: "Senior backend engineer", summary: "Builds APIs on Kubernetes.", skills: [],
    experience: [{ index: 0, points: ["Built a payments API for 90000 users"] }, { index: 7, points: ["Invented job"] }],
  }, job);
  assert.deepEqual(bad, base);
});

test("a name in the middle of a two-column CV is found, and a GitHub profile beats a project", () => {
  const c = findContacts(
    ["Technical Skills", "Azure Service Bus", ...Array(30).fill("Built things"), "Boolean Labs", "Nimali Silva", "Kurunegala"].join("\n"),
    ["https://github.com/acme/some-project", "tel:+94771234567", "https://github.com/nimalis"], "nimali.s@example.com",
  );
  assert.equal(c.full_name, "Nimali Silva");
  assert.equal(c.portfolio_url, "https://github.com/nimalis");
  assert.equal(c.whatsapp, "+94771234567");
});

test("contacts are found in the CV text", () => {
  const c = findContacts("CURRICULUM VITAE\nKASUN PERERA\nSoftware Engineer\n077 123 4567 | kasun@example.com\nlinkedin.com/in/kasunp", ["https://github.com/kasunp"]);
  assert.deepEqual(c, {
    email: "kasun@example.com", full_name: "Kasun Perera", whatsapp: "+94771234567", linkedin_url: "linkedin.com/in/kasunp", portfolio_url: "https://github.com/kasunp",
  });
});
