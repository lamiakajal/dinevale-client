import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { CopyrightYear } from "@/components/layout/copyright-year";
import { FacebookIcon, GitHubIcon, XIcon } from "@/components/layout/social-icons";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "GitHub", href: siteConfig.social.github, Icon: GitHubIcon },
];

export function SiteFooter() {
  return (
    <footer className="print:hidden border-t bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo size="sm" />
          <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
        </div>

        {siteConfig.footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-3 text-base font-semibold">{group.title}</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="mb-3 text-base font-semibold">Contact</h2>
          <a href={`mailto:${siteConfig.email}`} className="text-sm text-muted-foreground hover:text-foreground">
            {siteConfig.email}
          </a>
          <ul className="mt-4 flex gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; <CopyrightYear /> DineVale. All rights reserved.</p>
          <p>
            Built by{" "}
            <a href={siteConfig.author.url} target="_blank" rel="noreferrer" className="font-medium text-foreground hover:underline">
              {siteConfig.author.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
