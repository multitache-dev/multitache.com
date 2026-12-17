import { test, expect } from "@playwright/test";

test("la page d’accueil présente MULTITÂCHE dans le Grésivaudan", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    /MULTITÂCHE.*Grésivaudan/,
  );
});
