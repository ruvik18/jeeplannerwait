import Image from "next/image";

type PageHeroProps = {
  title: string;
  subtitle: string;
  bannerText: string;
  illustrationSrc?: string;
};

export function PageHero({
  title,
  subtitle,
  bannerText,
  illustrationSrc = "/clock.png",
}: PageHeroProps) {
  return (
    <div className="flex min-h-[calc(100dvh-7rem)] flex-col sm:min-h-0 sm:block">
      <section className="flex flex-1 flex-col items-center justify-center bg-background px-4 py-8 text-center sm:block sm:flex-none sm:px-6 sm:pb-16 sm:pt-12 md:pb-20 md:pt-16">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-copernicus text-[2.25rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-6xl sm:leading-[1.1]">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-md font-dmsans text-[15px] leading-relaxed text-foreground sm:mt-5 sm:max-w-none sm:text-sm md:text-[15px]">
            {subtitle}
          </p>
        </div>
      </section>

      <section className="flex flex-1 flex-col items-center justify-center bg-[#5870F9] px-4 py-8 sm:block sm:flex-none sm:px-6 sm:py-16 md:py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Image
            src={illustrationSrc}
            alt=""
            width={320}
            height={320}
            className="h-36 w-36 object-contain sm:h-56 sm:w-56 md:h-64 md:w-64"
            priority
          />
          <p className="mt-5 max-w-md font-copernicus text-lg font-medium leading-snug text-[#242D64] sm:mt-8 sm:max-w-lg sm:text-[1.35rem] md:mt-10 md:text-[1.65rem] md:leading-snug">
            {bannerText}
          </p>
        </div>
      </section>
    </div>
  );
}
