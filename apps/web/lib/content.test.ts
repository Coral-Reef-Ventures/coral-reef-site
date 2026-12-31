import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { segments } from "./markset.ts";
import { doorProducts } from "./products.ts";
import { site, socialAccounts } from "./site.tsx";
import { CARD_HEADLINE } from "./social-card.ts";

const text = (file: string, slots: string[] = []) =>
  segments(file, slots)
    .map((s) => ("html" in s ? s.html : `[[${s.slot}]]`))
    .join("\n");

const h1s = (html: string) => html.match(/<h1\b/g)?.length ?? 0;

describe("the door's content", () => {
  const door = text("door.md");

  it("parses as Markset with no error, with one h1 and neither the form nor the sign-in", () => {
    expect(h1s(door)).toBe(1);
    for (const gone of ["Get involved", "Have an invitation?", 'id="involved"', 'id="invited"', "[[interest-form]]"]) {
      expect(door, gone).not.toContain(gone);
    }
  });

  // The order of the 2026-12-31 rewrite: what no tool a team has can say, the problem (each change makes a decision
  // nobody sees), the four questions a team should be able to answer, the four introduced on their cards before
  // anything shows how they fit, the loop, the whitepaper, the origin story and the contact.
  it("carries the copy in its order", () => {
    const order = [
      "Your tools track the work. Nothing tracks the product",
      "What your product is supposed to do today",
      "Every change makes a decision. Most of them, nobody sees",
      "Four questions, on any day",
      "What is the product supposed to do?",
      "Who decided that, and why?",
      "Does it still do it?",
      "Did it help anyone?",
      "Two open foundations. Two products",
      "Markset",
      "Intentset",
      "Streamlane",
      "Driftline",
      "From a promise to proof that it helped",
      "What you learn from use becomes the next thing you promise.",
      "None of the four requires another",
      "Intent is the work: building software when agents write the code",
      "Why we started Coral Reef Ventures",
      "Talk to us",
      "hello@coralreefventures.com",
    ];
    let at = 0;
    for (const phrase of order) {
      const found = door.indexOf(phrase, at);
      expect(found, phrase).toBeGreaterThan(-1);
      at = found;
    }
  });

  // A question's tile and the step that answers it name the same product, by the class that gives both its accent.
  it("gives each question the accent of the one that answers it", () => {
    const asks = door.slice(door.indexOf('class="ms-grid asks"'), door.indexOf("Today the answers are spread"));
    expect([...asks.matchAll(/class="ms-grid-item (\w+)"/g)].map((m) => m[1])).toEqual([
      "intentset",
      "streamlane",
      "intentset",
      "driftline",
    ]);
  });

  // The card a link previews as carries the page's own headline (`pnpm run social-card` draws it).
  it("has the social card's headline as its h1", () => {
    expect(door).toMatch(new RegExp(`<h1[^>]*>${CARD_HEADLINE}</h1>`));
  });

  // Markset and Intentset are open foundations, not products (Gary, 2026-10-06): only Streamlane and Driftline are.
  it("never calls the four products", () => {
    expect(door).not.toMatch(/\b(four|the) products\b/i);
    expect(door).toContain("Markset and Intentset are open foundations");
  });

  // The page says what each one is and where it fits, not how early it is (Gary, 2026-10-06).
  it("does not hedge the narrative with how early it is", () => {
    for (const hedge of ["building toward", "still building", "not how", "available yet", "available today"]) {
      expect(door, hedge).not.toContain(hedge);
    }
  });

  // The whitepaper is one page, kept once: no PDF beside it to maintain twice (Gary, 2026-10-06). Since 2026-10-26 it is
  // an article like any other, at /articles/intent-is-the-work/ (Gary's decision).
  it("offers the whitepaper as its page, ungated, and nowhere as a PDF", () => {
    expect(door).toContain('href="/articles/intent-is-the-work/"');
    expect(door).not.toMatch(/\.pdf\b/);
    expect(text("articles/intent-is-the-work.md")).not.toMatch(/\.pdf\b/);
    expect(readdirSync(join(import.meta.dirname, "..", "public")).filter((f) => f.endsWith(".pdf"))).toEqual([]);
  });

  // A reader reaches each action in its context, not as a row at the top to skip to (Gary, 2026-10-06).
  it("offers each explicit action in its own section, and none in the hero", () => {
    const hero = door.slice(0, door.indexOf("<hr"));
    expect(hero).not.toContain('class="actions"');
    const section = (heading: string) => door.slice(door.indexOf(heading), door.indexOf("<hr", door.indexOf(heading)));
    expect(section("Intent is the work")).toContain("Read the whitepaper");
    expect(section("Talk to us")).toContain("Take part");
    expect(door).toContain('href="/articles/intent-is-the-work/"');
    expect(door.match(/href="\/get-involved\/"/g)?.length).toBe(2);
  });

  // The door makes the case and does not demonstrate it: the worked example and the internal pilot both came off on
  // 2026-10-08. What each product is stays on its card, and the evidence lives where its context does, in the
  // whitepaper and in Intentset's adoption log.
  it("claims no adoption evidence, review or conformance, and carries no worked example", () => {
    expect(door).not.toMatch(/\bverified by\b|\bconform/i);
    expect(door).not.toMatch(/\bpilot\b|\bcustomer evidence\b/i);
    expect(door).not.toMatch(/\bIllustrative\b|Schedule an assessment/);
  });

  // The origin story is the company's voice and carries no byline (2026-10-08), rewritten 2026-10-15 to tell the story
  // and say what the name means (Gary confirmed both): the first and last sentences pin both ends, and no name appears.
  it("keeps the origin story word for word, unsigned", () => {
    expect(door).toContain(
      "We have been building software with agents for two years: repositories of hundreds of thousands of lines, documentation the agents kept up, deliberate architecture and automated quality gates.",
    );
    expect(door).toContain("Software built by many agents can too, when every part is built to the same intent.");
    expect(door).not.toContain("Gary");
    expect(door).not.toMatch(/\bI’ve\b|\bMy aim\b/);
  });

  it("links a visitor to Markset and Intentset only, and reads 'Open to invited guests' for the two behind the door", () => {
    expect(door).toContain("https://markset.org");
    expect(door).toContain("https://intentset.org");
    expect(door).not.toContain("https://driftline.app");
    expect(door).not.toContain("streamlane.app");
    expect(door.match(/Open to invited guests\./g)).toHaveLength(2);
    expect(doorProducts.filter((p) => p.cta).map((p) => p.slug)).toEqual(["markset", "intentset"]);
  });

  it("refuses a slot it was not given", () => {
    expect(() => segments("get-involved.md", ["interest-form"])).toThrow(/unknown slot/);
  });
});

describe("the Get involved page", () => {
  const page = text("get-involved.md", ["interest-form", "sign-in"]);

  it("has one h1, Get involved, and puts the sign-in and then the form where the copy says", () => {
    expect(h1s(page)).toBe(1);
    expect(page).toMatch(/<h1[^>]*>Get involved<\/h1>/);
    expect(page).toMatch(/<h2 id="invited">Have an invitation\?<\/h2>/);
    expect(page).toMatch(/<h2 id="involved">Tell us about yourself<\/h2>/);
    expect(page.indexOf("Get involved")).toBeLessThan(page.indexOf("Have an invitation?"));
    expect(page.indexOf("Have an invitation?")).toBeLessThan(page.indexOf("[[sign-in]]"));
    expect(page.indexOf("[[sign-in]]")).toBeLessThan(page.indexOf("Tell us about yourself"));
    expect(page.indexOf("Tell us about yourself")).toBeLessThan(page.indexOf("[[interest-form]]"));
  });
});

// Eddy is in planning (2026-10-09): every page's footer links to /eddy/ as "The step before intent", which shows the
// loop one step earlier. The home page makes no case for it, and Eddy has no card, mark, accent or domain yet, so
// neither page links out for it.
describe("the step before intent", () => {
  const door = text("door.md");
  const eddy = text("eddy.md");

  it("is reached from every page's footer, not from the door's copy", () => {
    expect(site.config.footer.links).toContainEqual({ label: "The step before intent", href: "/eddy/" });
    expect(door).not.toContain("/eddy/");
    expect(door).not.toMatch(/before intent|\bEddy\b/i);
  });

  it("leaves the door's four cards as they are", () => {
    expect(door).not.toMatch(/class="[^"]*\beddy\b/);
    expect(doorProducts.map((p) => p.slug)).not.toContain("eddy");
  });

  it("has one h1 and shows the loop as six steps, Capture first, then the door's five", () => {
    expect(h1s(eddy)).toBe(1);
    const order = ["Capture.", "Intent.", "Execution.", "Verification.", "Release.", "Feedback."];
    let at = 0;
    for (const step of order) {
      const found = eddy.indexOf(`<strong>${step}</strong>`, at);
      expect(found, step).toBeGreaterThan(-1);
      at = found;
    }
  });

  it("says Eddy is in planning, keeps it independent, and claims no price, date, domain or release", () => {
    expect(eddy).toContain("Eddy is in planning");
    expect(eddy).toContain("planned to stand on its own");
    expect(eddy).not.toMatch(/\$\d|\bper month\b|\bavailable now\b|\bbeta\b|\b20\d\d\b/i);
    expect(eddy).not.toMatch(/https?:\/\/(?!markset\.org|intentset\.org)/);
    expect(eddy).toContain('href="/get-involved/"');
    expect(eddy).toContain("hello@coralreefventures.com");
  });
});

describe("the privacy page", () => {
  const privacy = text("privacy.md");

  // The retention periods (plan §2.3a). amplify/areas/retention.test.ts ties each sentence to its constant.
  it.each(["12 months", "13 months", "90 days", "24 hours", "10 minutes", "1 month", "35 days", "within a few days"])(
    "states %s",
    (period) => {
      expect(privacy).toContain(period);
    },
  );

  it("says what is stored, the browser's part, erasure and the one contact address", () => {
    for (const phrase of [
      "What the interest form stores",
      "What the invitation sign-in stores",
      "What your browser keeps",
      "erase",
      "hello@coralreefventures.com",
    ]) {
      expect(privacy, phrase).toContain(phrase);
    }
  });
});

describe("the privacy page's page counts (CRV-017)", () => {
  const privacy = text("privacy.md");

  it("keeps the no-tracking promise and says what is counted, from where, and what is never kept", () => {
    for (const phrase of [
      "There is no tracking, no analytics and no third-party script on this site",
      "we count how many times each page is requested each day",
      "which site the request came from, by its name only",
      "from our host's own logs",
      "We leave out known bots.",
      "We keep those counts for 13 months.",
      "We never keep an address, a browser, or anything else that could tell one visitor from another",
    ]) {
      expect(privacy, phrase).toContain(phrase);
    }
  });
});

describe("the terms page", () => {
  const terms = text("terms.md");

  it("names the company, what it covers, the privacy page's part and the one contact address", () => {
    for (const phrase of [
      "Coral Reef Ventures, Inc.",
      "Streamlane and Driftline",
      "privacy page",
      "last changed on",
      "hello@coralreefventures.com",
    ]) {
      expect(terms, phrase).toContain(phrase);
    }
  });
});

describe("the privacy page's Streamlane part", () => {
  const privacy = text("privacy.md");

  it("says what sign-in gives Streamlane, where it is stored, what goes to a model, and how long it is kept", () => {
    for (const phrase of [
      "Streamlane: signing in",
      "your name, your verified email address and the address of your profile picture",
      "United States (Ohio)",
      "Amazon Bedrock",
      "we do not use it to train models",
      "Streamlane: how long it is kept",
      "Streamlane sends no email",
      "are deleted after 1 month",
    ]) {
      expect(privacy, phrase).toContain(phrase);
    }
  });
});

describe("a production build", () => {
  const out = join(import.meta.dirname, "..", "out");
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const full = join(dir, name);
      return statSync(full).isDirectory() ? walk(full) : [full];
    });

  // Present after `pnpm web:build`. The stub backend answers by what a visitor types, so it must not reach a reader.
  it.skipIf(!existsSync(out))("holds no trace of the stub backend", () => {
    for (const file of walk(out).filter((f) => f.endsWith(".js"))) {
      expect(readFileSync(file, "utf8"), file).not.toContain("stubbed outage");
    }
  });
});

// The company's accounts (MKT-2): every page's footer links each by its plain name, and links nothing else outside.
describe("the footer's social links", () => {
  const footer = renderToStaticMarkup(site.config.footer.maker);

  it("names the four accounts, in order, each linked to its profile", () => {
    expect(socialAccounts.map((a) => a.label)).toEqual(["LinkedIn", "X", "Bluesky", "Threads"]);
    expect(footer).toContain(
      'Follow us on <span><a href="https://www.linkedin.com/company/coral-reef-ventures/" rel="me">LinkedIn</a></span><span>, <a href="https://x.com/coralreefvntrs" rel="me">X</a></span><span>, <a href="https://bsky.app/profile/coralreefventures.com" rel="me">Bluesky</a></span><span> and <a href="https://www.threads.com/@coralreefventures" rel="me">Threads</a></span>',
    );
  });

  it("links out only to the contact address and those accounts", () => {
    const outside = [...footer.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    expect(outside).toEqual(["mailto:hello@coralreefventures.com", ...socialAccounts.map((a) => a.href)]);
  });
});
