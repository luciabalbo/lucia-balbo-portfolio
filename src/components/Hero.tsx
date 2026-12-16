import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="container-main relative flex min-h-[calc(100svh-96px)] flex-col justify-between py-12 md:py-16"
    >
      <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-12">

        <div className="lg:col-span-10">

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E13922]" />

            <p className="font-mono text-[10px] tracking-[0.18em] text-[#292725]/65 md:text-xs">
              DISEÑO DIGITAL Y DESARROLLO WEB — ARGENTINA
            </p>
          </div>

          <h1 className="font-display text-[clamp(4.5rem,13vw,12rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
            Lucia
            <br />
            <span className="text-[#E13922]">Balbo.</span>
          </h1>

          <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

            <div>
              <h2 className="max-w-xl text-xl font-medium leading-relaxed md:text-3xl">
                Diseñadora digital
                <span className="text-[#E13922]"> & </span>
                desarrolladora frontend.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#292725]/70">
                Diseño experiencias digitales que combinan creatividad,
                estrategia y tecnología. Transformo ideas en experiencias web
                con identidad propia.
              </p>
            </div>

            <Link
              href="#work"
              className="group flex w-fit items-center gap-3 border-b border-[#292725]/40 pb-3 text-xs font-medium tracking-wide transition-colors hover:border-[#E13922] hover:text-[#E13922]"
            >
              DESCUBRÍ MIS PROYECTOS
              <ArrowDown
                size={15}
                className="transition-transform group-hover:translate-y-1"
              />
            </Link>
          </div>
        </div>

        <div className="hidden lg:col-span-2 lg:flex lg:items-start lg:justify-end">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#F2C94C]">
            <span className="font-display text-4xl font-semibold text-[#292725]">
              LB.
            </span>
          </div>
        </div>
      </div>

      <div className="mt-16 flex items-center justify-between border-t border-[#292725]/15 pt-5">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1F2E87]" />

          <span className="font-mono text-[9px] tracking-widest text-[#292725]/65">
            DISPONIBLE PARA NUEVOS PROYECTOS
          </span>
        </div>

        <span className="font-mono text-[9px] tracking-widest text-[#292725]/55">
          DESLIZÁ PARA EXPLORAR ↓
        </span>
      </div>
    </section>
  );
}
