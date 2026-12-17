import Image from "next/image";

export default function Logo({ large = false }: { large?: boolean }) {
  return (
    <Image
      src="/accueil/logo.png"
      alt="Multitâche"
      width={large ? 365 : 180}
      height={large ? 77 : 38}
      className="mx-auto object-cover"
      priority
    />
  );
}
