import type { Metadata } from "next";
import { HOTEL_CONFIG } from "@/config/hotel";
import { getFullGallerySnapshot } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";

export const metadata: Metadata = buildPageMetadata({
  title: "Gallery",
  description: `Explore photographs and approved property videos of ${HOTEL_CONFIG.brand.fullName} in Nagpur across rooms, dining, lobby, exterior, and conference spaces.`,
  path: "/gallery",
});

export default function GalleryPage() {
  const { photos, categoryCounts, videos } = getFullGallerySnapshot();

  return (
    <div className="bg-[#080808] pt-24 pb-20 sm:pt-28">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Gallery" },
          ]}
        />

        <div className="max-w-3xl space-y-5 pb-12">
          <SectionHeading
            as="h1"
            eyebrow="VISUAL GALLERY"
            title="ND Suites Photo & Video Archive"
            description="Browse genuine ND Suites property photographs by space alongside approved hotel videos. Categories without client-supplied photographs show transparent pending placeholders."
          />
        </div>

        <GalleryBrowser
          photos={photos}
          categoryCounts={categoryCounts}
          videos={videos}
        />
      </Container>
    </div>
  );
}
