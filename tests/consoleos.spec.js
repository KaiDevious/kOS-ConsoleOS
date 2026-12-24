const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("shell starts without browser console errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.reload();
  await expect(page.getByRole("heading", { name: "Welcome home." })).toBeVisible();
  await expect(page.locator("#currentDashboardName")).toContainText("Xbox One X");
  expect(errors).toEqual([]);
});

test("all official and pride themes apply and persist", async ({ page }) => {
  await page.getByRole("button", { name: "Appearance" }).click();
  const choices = ["navy","dark","light","lamplight","glass","pride","bi","trans","pan","nonbinary"];
  for (const theme of choices) {
    await page.locator('[data-theme-choice="' + theme + '"]').click();
    await expect(page.locator("body")).toHaveAttribute("data-theme", theme);
    await expect(page.locator('[data-theme-choice="' + theme + '"]')).toHaveAttribute("aria-pressed", "true");
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("kos-consoleos-v2")));
    expect(saved.theme).toBe(theme);
  }
});

test("accent and wallpaper selections update and persist", async ({ page }) => {
  await page.getByRole("button", { name: "Appearance" }).click();
  await page.locator('[data-accent="#39c6a3"]').click();
  await expect(page.locator('[data-accent="#39c6a3"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator('[data-wallpaper="violet"]').click();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("kos-consoleos-v2")));
  expect(saved.accent).toBe("#39c6a3");
  expect(saved.wallpaper).toBe("violet");
  await page.reload();
  await expect(page.locator("body")).toHaveAttribute("style", /wallpaper/);
});

test("all ten dashboards apply, render and survive reload", async ({ page }) => {
  const choices = ["blades","nxe","modern","xbox17","series","ps3","ps4","ps5","switch","custom"];
  for (const dashboard of choices) {
    if (await page.locator("body").getAttribute("data-dashboard") === "blades") {
      await page.locator('[data-blade="system"]').click();
      await page.locator('[data-blade-panel="system"] [data-action="studio"]').click();
    } else {
      await page.getByRole("button", { name: "Dashboard Studio" }).click();
    }
    await page.locator('[data-dashboard-choice="' + dashboard + '"]').click();
    await page.getByRole("button", { name: "Use this dashboard" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-dashboard", dashboard);
    if (dashboard === "blades") {
      await expect(page.locator(".blades-ui")).toBeVisible();
      await expect(page.locator(".standard-dashboard")).toBeHidden();
    } else {
      await expect(page.locator(".standard-dashboard")).toBeVisible();
      await expect(page.locator(".blades-ui")).toBeHidden();
    }
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("kos-consoleos-v2")));
    expect(saved.dashboard).toBe(dashboard);
  }
  await page.reload();
  await expect(page.locator("body")).toHaveAttribute("data-dashboard", "custom");
});

test("Guide opens, switches tabs, closes with Escape and restores focus", async ({ page }) => {
  const trigger = page.locator("#guideButton");
  await trigger.click();
  await expect(page.locator("#guideBackdrop")).toHaveClass(/open/);
  await page.locator('.guide-tab[data-guide-tab="notifications"]').click();
  await expect(page.getByRole("heading", { name: "Notifications" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#guideBackdrop")).not.toHaveClass(/open/);
  await expect(trigger).toBeFocused();
});

test("Guide credits tab acknowledges both Xenia reference projects", async ({ page }) => {
  await page.locator("#guideButton").click();
  await page.locator('.guide-tab[data-guide-tab="credits"]').click();
  await expect(page.getByRole("heading", { name: "Credits" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View Xenia Dashboard on GitHub" })).toHaveAttribute("href", "https://github.com/ALHROOBIX/Xenia-Dashboard");
  await expect(page.getByRole("link", { name: "View Blades 2005 Theme on GitHub" })).toHaveAttribute("href", "https://github.com/ALHROOBIX/Blades-2005-Theme-for-Xenia-Dashboard");
});

test("D shortcut opens Guide and close button works", async ({ page }) => {
  await page.keyboard.press("d");
  await expect(page.locator("#guideBackdrop")).toHaveClass(/open/);
  await page.locator("#guideClose").click();
  await expect(page.locator("#guideBackdrop")).not.toHaveClass(/open/);
});

test("Guide remains within the visible viewport", async ({ page }) => {
  await page.locator("#guideButton").click();
  const rect = await page.locator(".guide-window").boundingBox();
  const viewport = page.viewportSize();
  expect(rect.x).toBeGreaterThanOrEqual(0);
  expect(rect.y).toBeGreaterThanOrEqual(0);
  expect(rect.x + rect.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(rect.y + rect.height).toBeLessThanOrEqual(viewport.height + 1);
});

test("Blades dashboard recreates five vertical blades with one expanded content panel", async ({ page }) => {
  await page.getByRole("button", { name: "Dashboard Studio" }).click();
  await page.locator('[data-dashboard-choice="blades"]').click();
  await page.getByRole("button", { name: "Use this dashboard" }).click();
  await expect(page.locator(".blades-ui")).toBeVisible();
  await expect(page.locator(".app-topbar")).toBeHidden();
  await expect(page.locator(".sidebar")).toBeHidden();
  await expect(page.locator(".blades-guide")).toBeVisible();
  const tabs=page.locator(".blade-spine");
  await expect(tabs).toHaveCount(5);
  await expect(page.locator(".blade-column.active")).toHaveAttribute("data-blade-column","games");
  await page.locator('[data-blade="games"]').focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('[data-blade="media"]')).toHaveAttribute("aria-selected","true");
  await expect(page.locator('[data-blade-panel="media"]')).toBeVisible();
  await expect(page.locator(".blade-column.active")).toHaveAttribute("data-blade-column","media");
  await page.locator('[data-blade="system"]').click();
  await expect(page.locator('[data-blade-panel="system"]')).toBeVisible();
  await page.locator(".blades-guide").click();
  await expect(page.locator("#guideBackdrop")).toHaveClass(/open/);
});

test("friends can be added and removed safely", async ({ page }) => {
  await page.locator("#guideButton").click();
  await page.getByRole("button", { name: /Friends & party/ }).click();
  await page.locator("#friendName").fill("TestPlayer");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByText("TestPlayer")).toBeVisible();
  await page.locator(".guide-row").filter({ hasText: "TestPlayer" }).getByRole("button", { name: "Remove" }).click();
  await expect(page.getByText("TestPlayer")).toHaveCount(0);
});

test("sleep screen can be woken by click and Escape", async ({ page }) => {
  await page.locator("#guideButton").click();
  await page.locator('.guide-tab[data-guide-tab="power"]').click();
  await page.getByRole("button", { name: /Sleep console/ }).click();
  await expect(page.locator("#sleepScreen")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#sleepScreen")).toHaveCount(0);
});

test("small viewport does not create horizontal page overflow", async ({ page }) => {
  const dimensions = await page.evaluate(() => ({
    client: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth
  }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client + 1);
});


test("custom accent overrides all theme families", async ({ page }) => {
  await page.getByRole("button", { name: "Appearance" }).click();
  const themes = ["navy","dark","light","lamplight","glass","pride","bi","trans","pan","nonbinary"];
  for (const theme of themes) {
    await page.locator('[data-theme-choice="' + theme + '"]').click();
    await page.locator('[data-accent="#39c6a3"]').click();
    const accent = await page.evaluate(() => getComputedStyle(document.body).getPropertyValue("--accent").trim());
    expect(accent).toBe("#39c6a3");
  }
});

test("all theme and dashboard combinations have a visible layout and background", async ({ page }) => {
  const themes = ["navy","dark","light","lamplight","glass","pride","bi","trans","pan","nonbinary"];
  const dashboards = ["blades","nxe","modern","xbox17","series","ps3","ps4","ps5","switch","custom"];
  const results = await page.evaluate(({themes,dashboards}) => {
    const body = document.body;
    const standard = document.querySelector(".standard-dashboard");
    const blades = document.querySelector(".blades-ui");
    const output = [];
    for (const theme of themes) {
      body.dataset.theme = theme;
      for (const dashboard of dashboards) {
        body.dataset.dashboard = dashboard;
        const visible = dashboard === "blades"
          ? getComputedStyle(blades).display !== "none"
          : getComputedStyle(standard).display !== "none";
        const background = getComputedStyle(body).backgroundImage;
        const widthOK = document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1;
        output.push({theme,dashboard,visible,backgroundOK:background !== "none",widthOK});
      }
    }
    return output;
  }, {themes,dashboards});
  expect(results).toHaveLength(100);
  expect(results.filter(x=>!x.visible || !x.backgroundOK || !x.widthOK)).toEqual([]);
});


test("Blades dashboard stays within small screens and keeps all five spines visible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.getByRole("button", { name: "Dashboard Studio" }).click();
  await page.locator('[data-dashboard-choice="blades"]').click();
  await page.getByRole("button", { name: "Use this dashboard" }).click();
  const dimensions = await page.evaluate(() => ({
    client: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth,
    stageClient: document.querySelector(".blades-stage").clientWidth,
    stageScroll: document.querySelector(".blades-stage").scrollWidth
  }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.client + 1);
  expect(dimensions.stageScroll).toBeLessThanOrEqual(dimensions.stageClient + 1);
  await expect(page.locator(".blade-spine")).toHaveCount(5);
});
