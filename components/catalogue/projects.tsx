import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "../ui/card";

export function ProjectCard({
  title,
  description,
  photo,
  href,
}: {
  title: string;
  description: string;
  photo: ReactNode;
  href: string;
}) {
  return (
    <Card className="text-forest bg-transparent py-0 text-base ring-0">
      <Link href={href} className="group rounded-xl focus-visible:outline-offset-[-3px]!">
        <div className="relative aspect-[328/245] overflow-hidden rounded-[29px]">{photo}</div>
        <h3 className="mt-4 font-bold underline-offset-4 group-hover:underline">{title}</h3>
        <p className="text-pine mt-2 text-[15px] leading-snug">{description}</p>
      </Link>
    </Card>
  );
}
