import Link from "next/link";
import BlackHoleText from "@/components/BlackHoleText";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen z-[1] grid grid-cols-2 gap-[60px] px-10 max-[900px]:flex max-[900px]:flex-col max-[900px]:justify-center max-[900px]:px-5 max-[900px]:pt-24 max-[900px]:pb-24 max-[900px]:text-center"
    >
      <div
        className="flex flex-col justify-center z-[2] pl-10 max-[900px]:pl-0 max-[900px]:items-center"
        style={{ animation: "fadeUp 0.8s cubic-bezier(0.2,0.7,0.2,1) 0.2s both" }}
      >
        <div
          className="font-sans text-[15px] text-txt-muted mb-8"
        >
          Fullstack developer
        </div>

        <h1
          className="font-sans font-extrabold text-[clamp(44px,7vw,96px)] leading-[0.88] tracking-[-3px] uppercase text-txt mb-5 max-[900px]:text-[clamp(36px,12.5vw,56px)]"
        >
          <span className="sr-only">
            Aokigahara — Fullstack developer
          </span>
          <span aria-hidden="true">
            <BlackHoleText text={"!A\u00f8ki"} />
            <br />
            <BlackHoleText text="gahara" className="text-accent" />
          </span>
        </h1>

        <p
          className="font-sans text-[15px] leading-[1.7] text-txt-muted max-w-[460px] mb-14 max-[900px]:mx-auto"
        >
          I build fullstack applications — from database schema and REST API to
          responsive UI. Shipping commercial projects for clients since
          2025.
        </p>

        <div
          className="font-sans text-[13px] text-txt-muted mb-10 -mt-6"
        >
          Open to full-time and freelance work, remote
        </div>

        <div
          className="flex flex-wrap gap-4 max-[900px]:justify-center"
        >
          <Link href="#projects" className="hero-cta">
            <BlackHoleText text="View Work" />{" "}
            <span className="arrow">{"\u2192"}</span>
          </Link>
          <a
            href="/cv/aokigahara-cv.pdf"
            download="Aokigahara_CV.pdf"
            className="hero-cta"
          >
            <BlackHoleText text="Download CV" />
          </a>
        </div>
      </div>

      <div className="flex items-center justify-center relative overflow-hidden max-[900px]:hidden" />

      <div className="absolute bottom-9 left-10 right-10 flex justify-between font-sans text-[13px] text-txt-muted z-[2] max-[900px]:left-5 max-[900px]:right-5 max-[900px]:bottom-5">
        <div>Cherkasy, Ukraine</div>
        <div>© 2026</div>
      </div>
    </section>
  );
}
