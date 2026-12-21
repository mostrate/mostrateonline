import { getImageProps } from "next/image";
import { templates } from "@/lib/config";

const MOBILE_QUERY = "(max-width: 1023px)";
const TRANSPARENT_PIXEL = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

function Capture({ slug, secondary = false }: { slug: string; secondary?: boolean }) {
  const { props } = getImageProps({
    src: `/previews/${slug}.webp?v=20261028`,
    alt: "",
    fill: true,
    sizes: secondary ? "(max-width: 1023px) min(62vw, 273px), 1px" : "(max-width: 1023px) min(78vw, 343px), 1px",
    quality: 75,
  });

  return (
    <picture>
      <source media={MOBILE_QUERY} srcSet={props.srcSet ?? props.src} sizes={props.sizes} />
      <img
        src={TRANSPARENT_PIXEL}
        alt=""
        loading={secondary ? "lazy" : "eager"}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </picture>
  );
}

export default function MobileHeroPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto mt-8 aspect-[1.6] w-full max-w-[440px] lg:hidden">
      <div className="absolute inset-x-[6%] inset-y-[10%] rotate-[-3deg] rounded-[2rem] border border-accent/30 bg-accent/10" />
      <div className="mobile-preview-desktop absolute left-[2%] top-[4%] w-[78%] rotate-[-3deg] overflow-hidden rounded-lg border border-white/30 bg-[#202124] shadow-[0_18px_46px_-18px_rgba(0,0,0,0.85)]">
        <div className="flex h-7 items-center gap-1.5 px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-white/60">
            {templates.items[0].previewAddress}
          </span>
        </div>
        <div className="relative aspect-[1440/900] overflow-hidden bg-white">
          <Capture slug={templates.items[0].slug} />
        </div>
      </div>
      <div className="mobile-preview-second absolute bottom-[2%] right-0 w-[62%] rotate-[4deg] overflow-hidden rounded-lg border border-white/40 bg-[#202124] shadow-[0_14px_40px_-12px_rgba(0,0,0,0.95)]">
        <div className="flex h-6 items-center gap-1 px-2">
          <span className="h-1 w-1 rounded-full bg-[#ff5f57]" /><span className="h-1 w-1 rounded-full bg-[#febc2e]" /><span className="h-1 w-1 rounded-full bg-[#28c840]" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-white/10 px-2 text-[8px] text-white/60">{templates.items[1].previewAddress}</span>
        </div>
        <div className="relative aspect-[1440/900] overflow-hidden bg-white"><Capture slug={templates.items[1].slug} secondary /></div>
      </div>
    </div>
  );
}
