import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume — Soubhik Halder",
  description: "View and download my professional resume.",
};

export default function ResumePage() {
  return (
    <>
      <PageTitle
        title="RESUME"
        subtitle="View and download my professional resume."
      />
      <div className="mb-5">
        <Button href={profile.resumeHref} external download arrow>
          Download PDF
        </Button>
      </div>
      <object
        data={profile.resumeHref}
        type="application/pdf"
        className="border-line h-[75vh] w-full rounded-lg border"
        aria-label="Resume PDF"
      >
        <p className="text-fg2 p-6 text-[13px]">
          Your browser can&rsquo;t display PDFs inline —{" "}
          <a href={profile.resumeHref} className="text-fg underline underline-offset-4" download>
            download the resume
          </a>{" "}
          instead.
        </p>
      </object>
    </>
  );
}
