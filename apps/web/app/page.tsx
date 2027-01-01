import type { Metadata } from "next";

import { DoorDocument } from "../lib/page.tsx";
import { DoorForward } from "../src/features/access/door-session/index.ts";
import { socialCardImages } from "../lib/social-card.ts";

const title = "Coral Reef Ventures · Nothing tracks the product";
const description =
  "Your tracker knows what was done and your repository knows the code. Neither can tell you what your product is supposed to do today, or whether it still does it. Coral Reef Ventures builds open foundations and focused tools that can.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Coral Reef Ventures",
    type: "website",
    locale: "en_US",
    title,
    description,
    url: "/",
    images: socialCardImages,
  },
  twitter: { card: "summary_large_image", title, description, images: socialCardImages },
};

/**
 * The door: the story and the four offerings. The form and the sign-in are on /get-involved/, and DoorForward sends a
 * visit meant for them there, since a locked site's gate still redirects to `/`.
 */
export default function Page() {
  return (
    <>
      <DoorForward />
      <DoorDocument file="door.md" />
    </>
  );
}
