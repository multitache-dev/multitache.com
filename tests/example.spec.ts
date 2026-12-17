import { test, expect } from "@playwright/test";

test("l’accueil présente les métiers, l’équipe, les étapes et les chantiers", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    /MULTITÂCHE.*Grésivaudan/,
  );
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Nos rénovations",
    /Rénovez votre bien/,
    "Comment ça marche ?",
    "Nos dernières réalisations",
    "Nous contacter",
  ]);
  await expect(main.getByRole("link", { name: /En savoir/ })).toHaveCount(4);
  await expect(main.locator('a[href^="#"]')).toHaveCount(0);
  await main.getByRole("link", { name: "Toutes nos réalisations" }).click();
  await expect(page).toHaveURL("/realisations");
  await expect(page.getByText("Cette page est en préparation.")).toBeVisible();
  await page.getByRole("link", { name: "Retour à l’accueil" }).click();
  await expect(page).toHaveURL("/");
});

test("les cartes et le menu mobile ouvrent des pages distinctes", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  expect(await page.evaluate(() => document.body.scrollWidth)).toBe(320);
  await page.getByRole("link", { name: /Plomberie.*En savoir/i }).click();
  await expect(page).toHaveURL("/services");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await page
    .getByRole("navigation", { name: "Navigation mobile" })
    .getByRole("link", { name: "Bons plans" })
    .click();
  await expect(page).toHaveURL("/bons-plans");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("le menu reprend les destinations de la maquette", async ({ page }) => {
  await page.setViewportSize({ width: 1512, height: 900 });
  await page.goto("/");
  for (const [label, path] of [
    ["Services & réalisations", "/services"],
    ["Avis", "/avis"],
    ["Bons plans", "/bons-plans"],
    ["Qui sommes-nous", "/qui-sommes-nous"],
    ["Contact", "/contact"],
    ["Accueil", "/"],
  ]) {
    const link = page.getByRole("banner").getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", path);
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
  }
});
