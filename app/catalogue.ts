import { reader } from "./reader";

function byOrder(
  a: { slug: string; entry: { order: number } },
  b: { slug: string; entry: { order: number } },
) {
  return a.entry.order - b.entry.order || a.slug.localeCompare(b.slug, "fr");
}

export async function getServices() {
  return (await reader.collections.services.all()).sort(byOrder);
}
export async function getProjects() {
  return (await reader.collections.realisations.all()).sort(byOrder);
}

export type Service = Awaited<ReturnType<typeof getServices>>[number];
export type Project = Awaited<ReturnType<typeof getProjects>>[number];
