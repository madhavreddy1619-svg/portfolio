import NextLink from "next/link";
import type { ComponentProps } from "react";
import { route, STATIC_PREVIEW } from "@/lib/route";

/** next/link in normal builds; a plain relative <a> in the static preview build. */
export default function Link({ href, prefetch, ...rest }: ComponentProps<typeof NextLink> & { href: string }) {
  if (STATIC_PREVIEW) return <a href={route(href)} {...rest} />;
  return <NextLink href={href} prefetch={prefetch} {...rest} />;
}
