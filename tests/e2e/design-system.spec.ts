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
  "prose",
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

test("feature-card grids fill the row and never exceed 4 cards per row", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "desktop layout");
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [path, selector] of [
    ["/", "#services .card-grid"],
    ["/", "#resources .card-grid"],
    ["/patient-resources", "[aria-labelledby=quick-links-heading] .card-grid"],
    ["/services/family-medicine", "[aria-labelledby=other-services-heading] .card-grid"],
  ] as const) {
    await page.goto(path);
    const id = `${path} ${selector}`;
    const result = await page.evaluate((gridSelector) => {
      const grid = document.querySelector(gridSelector)!;
      const rowsOf = () => {
        const tops = [...grid.children].map((el) => Math.round(el.getBoundingClientRect().top));
        return [...new Set(tops)].map((top) => tops.filter((t) => t === top).length);
      };
      const last = grid.lastElementChild!.getBoundingClientRect();
      const fills = Math.abs(last.right - grid.getBoundingClientRect().right) < 2;
      const now = rowsOf();
      // Simulate future content: 7 cards must wrap as 4 + 3.
      while (grid.children.length < 7) grid.append(grid.firstElementChild!.cloneNode(true));
      return { fills, now, seven: rowsOf() };
    }, selector);
    expect(result.fills, id).toBe(true);
    expect(result.now.length, id).toBe(1);
    expect(result.seven, id).toEqual([4, 3]);
  }
});

test("header logo, nav and Book button fit the row with room to spare", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "desktop nav");
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const slack = await page.evaluate(() => {
    const row = document.querySelector("header a[aria-label]")!.parentElement!;
    const style = getComputedStyle(row);
    const inner = row.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const items = [...row.children].filter((el) => getComputedStyle(el).display !== "none");
    const used =
      items.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) +
      (items.length - 1) * parseFloat(style.columnGap);
    return inner - used;
  });
  expect(slack).toBeGreaterThanOrEqual(8);
});
