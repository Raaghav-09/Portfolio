import { FiGithub, FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";
import { portfolio } from "@/config/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const year = new Date().getFullYear();
  const { personal, socials, navigation } = portfolio;

  return (
    <footer className="relative border-t border-border px-6 py-14 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="text-center md:text-left">
          <div className="font-display text-lg font-semibold text-gradient">
            {personal.name}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            © {year} {personal.name}. All Rights Reserved.
          </p>
        </div>

        <nav>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {navigation.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {socials.github && (
            <SocialIcon href={socials.github} label="GitHub">
              <FiGithub size={16} />
            </SocialIcon>
          )}
          {socials.linkedin && (
            <SocialIcon href={socials.linkedin} label="LinkedIn">
              <FiLinkedin size={16} />
            </SocialIcon>
          )}
          {socials.twitter && (
            <SocialIcon href={socials.twitter} label="Twitter / X">
              <FiTwitter size={16} />
            </SocialIcon>
          )}
          <SocialIcon href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personal.email}`} label="Email">
            <FiMail size={16} />
          </SocialIcon>
        </div>
      </div>
    </footer>
  );
}
