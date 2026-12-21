import { comoTrabajamos } from "@/lib/config";
import SectionHeader from "./SectionHeader";
import MobileBuildStory from "./MobileBuildStory";

export default function ComoTrabajamos() {
  return (
    <section id="como-trabajamos" className="border-t border-line">
      <div className="mx-auto max-w-shell max-sm:max-w-full px-[clamp(20px,4vw,60px)] pt-[clamp(64px,8vw,112px)] pb-[clamp(28px,3.5vw,44px)]">
        <SectionHeader
          label={comoTrabajamos.label}
          title={comoTrabajamos.title}
          subtitle={comoTrabajamos.subtitle}
          subtitleClassName="max-w-none"
        />
        <MobileBuildStory />
      </div>
    </section>
  );
}
