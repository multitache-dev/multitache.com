import { config, collection, fields } from "@keystatic/core";

export const markdocConfig = fields.markdoc.createMarkdocConfig({});

const catalogue = {
  title: fields.slug({ name: { label: "Titre", validation: { isRequired: true } } }),
  description: fields.text({
    label: "Description",
    multiline: true,
    validation: { isRequired: true },
  }),
  order: fields.integer({
    label: "Ordre d’affichage",
    description: "Les nombres les plus petits apparaissent en premier.",
    defaultValue: 100,
    validation: { isRequired: true },
  }),
};
export default config({
  storage: {
    kind: "local",
  },
  collections: {
    services: collection({
      label: "Services",
      slugField: "title",
      path: "content/services/*",
      schema: {
        ...catalogue,
        icon: fields.select({
          label: "Icône",
          options: [
            { label: "Plomberie", value: "bath" },
            { label: "Électricité", value: "zap" },
            { label: "Peinture", value: "paint" },
            { label: "Climatisation", value: "wind" },
            { label: "Travaux", value: "tools" },
          ],
          defaultValue: "tools",
        }),
      },
    }),
    realisations: collection({
      label: "Réalisations",
      slugField: "title",
      path: "content/realisations/*",
      schema: {
        ...catalogue,
        image: fields.image({
          label: "Photo",
          directory: "public/realisations",
          publicPath: "/realisations/",
          validation: { isRequired: true },
        }),
      },
    }),
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "posts/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        content: fields.markdoc({ label: "Content" }),
      },
    }),
  },
});
