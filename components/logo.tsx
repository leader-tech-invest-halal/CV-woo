import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold tracking-tight whitespace-nowrap">
      {/* Le nom est écrit juste à côté : l'image est décorative pour les lecteurs d'écran */}
      <Image src="/brand/cv-woo-logo.png" alt="" width={36} height={36} priority className="size-9 shrink-0 rounded-full" />
      <span className="text-lg">CV Woo</span>
    </Link>
  );
}
