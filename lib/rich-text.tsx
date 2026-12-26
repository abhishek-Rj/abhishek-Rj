import { Fragment, type ReactNode } from "react";
import Link from "next/link";

type Render = (text: string) => ReactNode;

interface RichTextProps {
  /** Text from content/site.json: **bold** and [label](href). */
  text: string;
  /** Replace a bold phrase or a link, keyed by its text or its href. */
  render?: Record<string, Render>;
}

export function TextLink({ href, className = "t", children }: { href: string; className?: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
    </a>
  );
}

/** The same text without the markup, for page descriptions. */
export function plainText(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\(.+?\)/g, "$1");
}

export function RichText({ text, render = {} }: RichTextProps) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)?.[1];
    if (bold) return <Fragment key={i}>{render[bold]?.(bold) ?? <strong>{bold}</strong>}</Fragment>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) {
      const [, label, href] = link;
      return <Fragment key={i}>{render[href]?.(label) ?? <TextLink href={href}>{label}</TextLink>}</Fragment>;
    }
    return part;
  });
}
