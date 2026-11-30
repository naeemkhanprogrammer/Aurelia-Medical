import { expect, test } from "@playwright/test";

/**
 * Guards the shared design system (docs/03-design-system.md): every visible piece of text uses a
 * type-scale token and every standard button has the token height + font size.
 */
const PAGES = [
  "/",
  "/about",
  "/doctors",
  "/doctors/saima-tehsin",
  "/services",
  "/services/family-medicine",
  "/insurance",
  "/patient-resources",
  "/contact",
  "/faqs",
  "/gallery",
  "/book-appointment",
  "/privacy-policy",
  "/new-patients",
  "/telemedicine",
];

const TOKENS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "title",
  "lead",
  "body",
  "body-sm",
  "caption",
  "label",
  "eyebrow",
  "button",
  "micro",
  "monogram",
];

const TEXT_SELECTOR = [
  "main :is(h1,h2,h3,h4,p,li,a,button,dt,dd,th,td,span,summary)",
  "header a",
  "footer :is(h2,p,a,dt,dd)",
].join(",");

for (const path of PAGES) {
  test(`${path} uses only type-scale sizes and standard buttons`, async ({ page }) => {
    await page.goto(path);
    const result = await page.evaluate(
      ({ tokens, selector }) => {
        const probe = document.createElement("span");
        probe.style.display = "block";
        document.body.append(probe);
        const allowed = new Set(
          tokens.map((token) => {
            probe.style.fontSize = `var(--type-${token})`;
            return getComputedStyle(probe).fontSize;
          }),
        );
        probe.style.fontSize = "var(--type-button)";
        const buttonFont = getComputedStyle(probe).fontSize;
        probe.style.height = "var(--button-height)";
        const buttonHeight = getComputedStyle(probe).height;
        probe.remove();

        const visible = (el: Element) =>
          (el as HTMLElement).offsetParent !== null && el.textContent?.trim();
        const offScale = [...document.querySelectorAll(selector)]
          .filter(visible)
          .filter((el) => !allowed.has(getComputedStyle(el).fontSize))
          .map((el) => `${el.tagName} ${getComputedStyle(el).fontSize}: ${el.textContent?.trim()}`);
        const offButtons = [...document.querySelectorAll("[class*='px-button-x']")]
          .filter((el) => (el as HTMLElement).offsetParent !== null)
          .filter((el) => {
            const style = getComputedStyle(el);
            return style.height !== buttonHeight || style.fontSize !== buttonFont;
          })
          .map((el) => el.textContent?.trim());
        return { offScale, offButtons };
      },
      { tokens: TOKENS, selector: TEXT_SELECTOR },
    );
    expect(result.offScale).toEqual([]);
    expect(result.offButtons).toEqual([]);
  });
}

test("the first section after an inner-page hero uses the after-hero spacing token", async ({
  page,
}) => {
  for (const path of PAGES.filter((p) => p !== "/" && p !== "/book-appointment")) {
    await page.goto(path);
    const { actual, expected } = await page.evaluate(() => {
      const section = document.querySelector("[data-page-hero] + section");
      const probe = document.createElement("div");
      probe.style.paddingTop = "var(--space-after-hero)";
      document.body.append(probe);
      const expected = getComputedStyle(probe).paddingTop;
      probe.remove();
      return { actual: section && getComputedStyle(section).paddingTop, expected };
    });
    expect(actual, path).toBe(expected);
  }
});
