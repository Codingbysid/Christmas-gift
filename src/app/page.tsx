import { FRAMES, UNEXPOSED_FRAMES } from "@/data/frames";
import { ContactSheetApp } from "@/components/ContactSheetApp";

export default function HomePage() {
  return (
    <ContactSheetApp frames={FRAMES} unexposedFrames={UNEXPOSED_FRAMES} />
  );
}
