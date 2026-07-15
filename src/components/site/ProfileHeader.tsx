import { Badge } from "@/components/ui/Badge";
import { SocialLinks } from "@/components/site/SocialLinks";
import { CopyEmail } from "@/components/site/CopyEmail";
import { profile } from "@/data/profile";

/**
 * Compact identity block: rounded-square pixel avatar, name, role +
 * copy-email, one-liner, availability, social icon row.
 */
export function ProfileHeader() {
  return (
    <header id="top" className="pt-5 pb-8">
      <div className="flex items-center gap-4">
        {/* rounded-square crop of the pixel portrait, zoomed to the face */}
        <div
          role="img"
          aria-label={`Pixel-art portrait of ${profile.name}`}
          className="border-line pixelated h-20 w-20 shrink-0 rounded-2xl border-2"
          style={{
            backgroundImage: "url(/Soubhik-pixels.png)",
            backgroundSize: "260% auto",
            backgroundPosition: "44% 30%",
            imageRendering: "pixelated",
          }}
        />
        <div className="min-w-0">
          <h1 className="text-fg text-[22px] leading-tight font-semibold tracking-tight">
            {profile.name}
          </h1>
          <p className="text-fg2 mt-0.5 flex flex-wrap items-center gap-x-2 text-[13px]">
            {profile.role}
            <span className="text-fg3">·</span>
            <CopyEmail email={profile.email} />
          </p>
          <div className="mt-2">
            <Badge tone="working">Available for work</Badge>
          </div>
        </div>
      </div>

      <p className="text-fg2 mt-5 text-[14px] leading-relaxed">
        Building production-grade software across full-stack, AI agents,
        automation and cloud — systems first, screens second.
      </p>

      <div className="mt-3 -ml-2">
        <SocialLinks items={profile.socials} />
      </div>
    </header>
  );
}
