import { test, expect } from "@playwright/test";

test("la page d’accueil présente MULTITÂCHE dans le Grésivaudan", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    /MULTITÂCHE.*Grésivaudan/,
  );
});

test("le menu mobile permet de consulter un métier et ses réalisations", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await page.getByRole("link", { name: "Services & réalisations" }).click();
  await page
    .getByRole("button", { name: /En savoir/ })
    .first()
    .click();
  const dialog = page.getByRole("dialog", { name: /Plomberie/i });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("link", { name: "Voir nos réalisations" }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#realisations$/);
});
test("la demande de devis indique le mode d’envoi et se ferme au clavier", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Demander un devis gratuit" }).click();
  const dialog = page.getByRole("dialog", { name: "Demande de devis" });
  await expect(dialog.getByLabel("Votre projet")).toBeEditable();
  await expect(dialog.getByRole("button", { name: "Préparer l’e-mail" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
