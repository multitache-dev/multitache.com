import Markdoc from "@markdoc/markdoc";
import { expect, it } from "vitest";
import config, { markdocConfig } from "./keystatic.config";

it("renders links from a Keystatic post with the site's Markdoc configuration", () => {
  const { reader } = config.collections.posts.schema.content;
  const { node } = reader.parse(undefined, {
    content: new TextEncoder().encode("Voir [nos services](/services)."),
  });

  expect(Markdoc.validate(node, markdocConfig)).toEqual([]);
  const html = Markdoc.renderers.html(Markdoc.transform(node, markdocConfig));
  expect(html).toContain('<a href="/services">nos services</a>');
});
