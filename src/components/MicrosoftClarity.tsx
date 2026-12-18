"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import {
  CLARITY_ENABLED as ENABLED,
  CLARITY_PROJECT_ID,
  CLARITY_SITE_TAG,
  clarityEvent,
  clarityTag,
  clarityUpgrade,
} from "@/lib/clarity";
import { getUTMParameters } from "@/lib/utm";

/**
 * Loads Microsoft Clarity site-wide and tags each session with site=credsettle, its landing page,
 * UTM parameters and the site sections visited. Clarity follows client-side
 * (App Router) navigations by itself, so no manual page-view calls are needed.
 */
export default function MicrosoftClarity() {
  const pathname = usePathname();
  const landingTagged = useRef(false);

  useEffect(() => {
    if (!ENABLED || !pathname) return;

    if (!landingTagged.current) {
      landingTagged.current = true;
      clarityTag("landing_page", pathname);
      for (const [key, value] of Object.entries(getUTMParameters())) clarityTag(key, value);
      if (document.referrer) {
        try {
          clarityTag("referrer_host", new URL(document.referrer).hostname);
        } catch {
          // ignore malformed referrers
        }
      }
    }

    clarityTag("page_section", pathname === "/" ? "home" : pathname.split("/")[1]);

    // Lead forms hard-redirect here right after a successful submit, which can cut off
    // the lead_submit event, so the thank-you view is the reliable conversion signal.
    if (pathname === "/thank-you") {
      clarityEvent("thank_you_view");
      clarityUpgrade("thank_you_view");
    }
  }, [pathname]);

  if (!ENABLED) return null;

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
      window.clarity("set", "site", "${CLARITY_SITE_TAG}");`}
    </Script>
  );
}
