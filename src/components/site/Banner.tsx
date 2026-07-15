import Image from "next/image";

/**
 * Boxed cover banner at the top of the home page — rounded corners, sits
 * inside the normal content column (not full-bleed).
 */
export function Banner() {
  return (
    <div className="border-line relative h-[130px] w-full overflow-hidden rounded-2xl border sm:h-[160px] md:h-[190px]">
      <Image
        src="/banner.jpg"
        alt=""
        fill
        priority
        sizes="640px"
        className="object-cover"
      />
    </div>
  );
}
