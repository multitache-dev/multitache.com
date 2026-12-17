import { notFound } from "next/navigation";
import React from "react";
import Markdoc from "@markdoc/markdoc";
import { reader } from "@/app/reader";
import { markdocConfig } from "@/keystatic.config";

export const dynamicParams = false;
export default async function Post(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const { slug } = params;

  const post = await reader.collections.posts.read(slug);

  if (!post) notFound();

  const { node } = await post.content();

  const errors = Markdoc.validate(node, markdocConfig);
  if (errors.length) {
    throw new Error(`Invalid content for ${slug}`, { cause: errors });
  }

  const renderable = Markdoc.transform(node, markdocConfig);

  return (
    <div>
      <h1>{post.title}</h1>
      {Markdoc.renderers.react(renderable, React)}
    </div>
  );
}

export async function generateStaticParams() {
  const slugs = await reader.collections.posts.list();

  return slugs.map((slug) => ({
    slug,
  }));
}
