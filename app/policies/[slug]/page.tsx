import type { Metadata } from "next";
import { titleFromSlug } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${titleFromSlug(slug, "policies")} – Shiv Interiors` };
}

const POLICY_INTRO: Record<string, string> = {
  "privacy-policy":
    "This Privacy Policy describes how your personal information is collected, used and shared when you visit or make a purchase from this site.",
};

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const title = titleFromSlug(slug, "policies");
  const intro =
    POLICY_INTRO[slug] ??
    `${title} — placeholder legal copy. Replace this section with your own policy text.`;

  return (
    <div className="bg-cream">
      <div className="relative grid-container py-80 lg:py-120">
        <div className="flex flex-col items-center justify-center gap-y-12">
          <h1 className="font-wide text-16 uppercase lg:text-24">{title}</h1>
        </div>
      </div>

      <div className="rich-text mx-auto flex max-w-[62ch] flex-col gap-16 px-16 pb-80 font-serif text-16 text-grey-dark lg:pb-120">
        <p>{intro}</p>
        <h2 className="pt-16 font-wide text-14 uppercase tracking-tight text-black">
          Information We Collect
        </h2>
        <p>
          When you visit the site, we automatically collect certain information
          about your device, including your web browser, IP address and time
          zone. We also collect information about how you interact with the
          site through cookies and similar technologies.
        </p>
        <h2 className="pt-16 font-wide text-14 uppercase tracking-tight text-black">
          How We Use Your Information
        </h2>
        <p>
          We use the information we collect to operate the site, process orders,
          communicate with you and improve our services. We will never sell your
          personal information to third parties.
        </p>
        <h2 className="pt-16 font-wide text-14 uppercase tracking-tight text-black">
          Your Rights
        </h2>
        <p>
          You may request access to, correction of, or deletion of the personal
          information we hold about you at any time by contacting
          privacy@example.com.
        </p>
        <h2 className="pt-16 font-wide text-14 uppercase tracking-tight text-black">
          Contact
        </h2>
        <p>
          Questions about this policy should be directed to privacy@example.com.
          Last updated: January 2026.
        </p>
      </div>
    </div>
  );
}
