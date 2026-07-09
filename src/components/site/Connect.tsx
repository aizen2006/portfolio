import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/site/CopyEmail";
import { profile } from "@/data/profile";

// Placeholder — swap for the real cal.com link when available.
const CAL_URL = "https://cal.com/soubhik-halder";

/** Quiet contact block: one line, book-a-meeting, copy email. */
export function Connect() {
  return (
    <div className="border-line rounded-lg border p-5">
      <p className="text-fg text-[14px] font-semibold">Let&rsquo;s build something.</p>
      <p className="text-fg2 mt-1 text-[13px] leading-relaxed">
        Full-stack, AI agents or automation — I usually reply within a day.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Button href={CAL_URL} external arrow>
          Book a meeting
        </Button>
        <CopyEmail email={profile.email} />
      </div>
    </div>
  );
}
