import { Badge } from "@/components/ui/Badge";
import { SocialLinks } from "@/components/site/SocialLinks";
import { CopyEmail } from "@/components/site/CopyEmail";
import { SwapAvatar } from "@/components/site/SwapAvatar";
import { profile } from "@/data/profile";

/**
 * Compact identity block: rounded-square pixel avatar, name, role +
 * copy-email, one-liner, availability, social icon row.
 */
export function ProfileHeader() {
  return (
    <header id="top" className="pt-5 pb-8">
      <div className="flex items-center gap-4">
        {/* tap the yin-yang token to swap between pixel and real portrait */}
        <SwapAvatar name={profile.name} />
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
        I build systems, not just software.
      </p>

      <div className="mt-3 -ml-2">
        <SocialLinks items={profile.socials} />
      </div>
    </header>
  );
}
