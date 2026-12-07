import { business, type SocialName } from "@/data/business";
import { InstagramIcon } from "@/components/ui/Icons";

const icons: Record<SocialName, typeof InstagramIcon> = {
  Instagram: InstagramIcon,
};

export function SocialLinks({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const border = onDark ? "border-white/25" : "border-ink/15";
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {business.socials.map((social) => {
        const Icon = icons[social.name];
        return (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.name} (${social.handle}), se abre en una pestaña nueva`}
              className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm ${border} transition duration-300 hover:-translate-y-0.5 hover:border-blush-500 hover:bg-blush-500 hover:text-white`}
            >
              <Icon /> {social.handle}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
