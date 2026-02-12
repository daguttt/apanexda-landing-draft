import Image from "next/image";
import {
  BriefcaseIcon,
  HandIcon,
  HomeIcon,
  PhoneIcon,
  SparkleIcon,
  UserIcon,
} from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { PrimaryButton, SectionBadge, WaveDivider } from "@/components/ui";
import { gallery, logos, navLinks, serviceCards, team } from "@/data/content";

export default function Home() {
  return (
    <div id="top" className="bg-[#f2f4f7] text-[#132844]">
      <Navbar links={navLinks} />

      <main className="pt-16">
        <section className="overflow-hidden bg-gradient-to-r from-[#38a363] via-[#38a363] to-[#143c67]">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:py-16">
            <div className="space-y-6 text-white">
              <SectionBadge className="bg-[#2e8552]">Apanexda</SectionBadge>
              <h1 className="max-w-md text-4xl leading-tight font-bold md:text-5xl">
                Dale un rayo de esperanza a un niño que lo necesita.
              </h1>
              <p className="max-w-md text-sm leading-6 text-emerald-100">
                Desde 1964, convertimos desafíos de la discapacidad en oportunidades de
                progreso para niños y jóvenes.
              </p>
              <div className="flex flex-wrap gap-3">
                <PrimaryButton href="#donar">Donar ahora</PrimaryButton>
                <a
                  href="#somos"
                  className="inline-flex items-center justify-center rounded-full border border-white/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#14355a]"
                >
                  Quiénes somos
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[2.25rem] border-4 border-white/20">
              <Image
                src="https://picsum.photos/seed/apanexda-hero/900/620"
                alt="Niños en actividad grupal"
                width={900}
                height={620}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <WaveDivider color="#f2f4f7" />

        <section
          id="somos"
          className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-16"
        >
          <SectionBadge className="bg-[#14355a]">¿Quiénes somos?</SectionBadge>
          <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-5">
              <h2 className="text-3xl leading-tight font-bold text-[#16263f] md:text-4xl">
                Transformando el potencial en independencia desde 1964
              </h2>
              <div className="max-w-xl border-l-4 border-[#3cb070] pl-5 text-[#344f6d]">
                <p className="mb-3 text-base leading-7">
                  Desde 1964, somos la institución líder en Barranquilla dedicada a
                  transformar la discapacidad en productividad.
                </p>
                <p className="text-base leading-7">
                  Combinamos rigor científico y un entorno de familia para habilitar,
                  educar e integrar laboralmente a jóvenes con retos cognitivos y motores.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-[1.75rem]">
              <Image
                src="https://picsum.photos/seed/apanexda-about/760/520"
                alt="Niño sonriendo"
                width={760}
                height={520}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#3ca467] py-14 text-white md:py-16">
          <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
            <div className="mb-8 text-center">
              <SectionBadge>Nuestra visión y misión</SectionBadge>
            </div>
            <div className="grid items-center gap-8 md:grid-cols-3">
              <article>
                <h3 className="mb-3 text-4xl font-semibold">Visión</h3>
                <p className="text-sm leading-6 text-emerald-50">
                  Ser una organización referente en la región Caribe por su modelo de
                  atención integral basado en evidencia científica y el fortalecimiento
                  familiar.
                </p>
              </article>
              <div className="flex justify-center">
                <div className="relative h-36 w-24 rounded-t-[5rem] rounded-b-[3rem] bg-gradient-to-b from-[#89e380] to-[#0f7a5b]">
                  <div className="absolute top-8 left-3 h-4 w-4 rounded-full bg-white/90" />
                  <div className="absolute bottom-2 left-1/2 h-20 w-3 -translate-x-1/2 rounded-full bg-white/45" />
                </div>
              </div>
              <article>
                <h3 className="mb-3 text-4xl font-semibold">Misión</h3>
                <p className="text-sm leading-6 text-emerald-50">
                  Brindar procesos integrales de habilitación y educación que impulsen la
                  autonomía, calidad de vida y participación social de cada joven y su
                  familia.
                </p>
              </article>
            </div>
          </div>
        </section>

        <WaveDivider color="#f2f4f7" top />

        <section className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <div className="text-center">
            <SectionBadge>Nuestro equipo</SectionBadge>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <article key={member.name} className="text-center">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={220}
                  height={220}
                  className="mx-auto h-40 w-40 rounded-full object-cover"
                />
                <h3 className="mt-4 text-xl font-semibold text-[#1a2d4a]">
                  {member.name}
                </h3>
                <p className="text-sm text-[#486280]">{member.role}</p>
                <p className="mt-1 inline-flex items-center gap-2 text-sm text-[#2a8e5a]">
                  <PhoneIcon className="h-4 w-4" /> Cel. {member.phone}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="mb-3 text-sm font-semibold text-[#1a2d4a]">Dirección:</p>
            <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#14355a] px-5 py-2 text-sm font-semibold text-white">
              <SparkleIcon className="h-4 w-4" /> Cra 45 No 82-93 (Barranquilla, Atlántico
              Colombia)
            </p>
          </div>
        </section>

        <section id="hacemos" className="bg-[#173b62] py-14 text-white">
          <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
            <div className="mb-6 text-center">
              <SectionBadge className="bg-white text-[#173b62]">
                ¿Qué hacemos?
              </SectionBadge>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <h2 className="max-w-lg text-4xl leading-tight font-bold">
                Damos voz, movimiento y futuro a quien el mundo dejó de mirar.
              </h2>
              <p className="border-l-4 border-[#38a969] pl-5 text-sm leading-7 text-blue-100">
                Impulsamos un programa pionero de inserción laboral para personas con
                capacidades diversas, trabajando con aliados reales y con un
                acompañamiento integral para la familia.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {gallery.map((image, index) => (
                <div
                  key={image}
                  className="overflow-hidden rounded-2xl border border-white/20 shadow-md"
                >
                  <Image
                    src={image}
                    alt={`Galería ${index + 1}`}
                    width={600}
                    height={420}
                    className="h-44 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider color="#f2f4f7" />

        <section id="servicios" className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
          <div className="text-center">
            <SectionBadge className="bg-[#14355a]">Nuestros servicios</SectionBadge>
            <h2 className="mt-5 text-3xl font-bold text-[#152740] md:text-4xl">
              Un lugar para crecer, una familia para apoyarte.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-[#4b6481]">
              Recibimos a tu hijo con amor y la ciencia necesaria para potenciar sus
              capacidades.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-3xl border border-[#b8dcc7] bg-[#f9fffb] p-5 text-center"
              >
                <h3 className="text-base font-semibold text-[#1b8050]">{card.title}</h3>
                <div className="mx-auto my-4 grid h-10 w-10 place-items-center rounded-full bg-[#e4f8ea] text-[#2d9a61]">
                  {index === 0 && <HandIcon className="h-5 w-5" />}
                  {index === 1 && <HomeIcon className="h-5 w-5" />}
                  {index === 2 && <BriefcaseIcon className="h-5 w-5" />}
                  {index === 3 && <UserIcon className="h-5 w-5" />}
                </div>
                <p className="text-xs leading-5 text-[#58708d]">{card.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#benefactores"
              className="inline-flex items-center gap-2 rounded-full bg-[#39b26f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2fa060]"
            >
              <PhoneIcon className="h-4 w-4" /> Contáctanos
            </a>
          </div>
        </section>

        <section id="benefactores" className="bg-[#f8faf9] py-12">
          <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
            <h2 className="text-center text-3xl font-bold text-[#162842]">
              Principales benefactores
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {logos.map((logo) => (
                <div
                  key={logo}
                  className="flex min-h-16 items-center justify-center rounded-xl bg-white px-2 text-center text-sm font-semibold text-[#2c9b61] shadow-sm"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider color="#f2f4f7" top />

        <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
          <div className="text-center">
            <SectionBadge>Nuestros casos de éxito</SectionBadge>
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="text-4xl leading-tight font-bold text-[#1a2b48]">
                &quot;Donde la ciencia encuentra al amor, los imposibles
                desaparecen&quot;
              </h2>
              <p className="mt-4 text-[#4f6782]">- Ariel Montoya</p>
              <div className="mt-6 overflow-hidden rounded-[1.5rem]">
                <Image
                  src="https://picsum.photos/seed/case-ariel/760/520"
                  alt="Caso de éxito"
                  width={760}
                  height={520}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <article className="space-y-4 text-sm leading-7 text-[#38506d]">
              <p>
                Ariel llegó a APANEXDA con un diagnóstico desafiante. Con intervención
                terapéutica intensiva, acompañamiento especializado y compromiso familiar,
                empezó a construir un nuevo camino.
              </p>
              <p>
                Hoy, además de trabajar con autonomía, continúa avanzando y demostrando
                que, con amor y ciencia, cada proceso puede transformarse en posibilidad
                real.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Independencia: Es mensajero oficial de la institución.</li>
                <li>Liderazgo: Participa en programas de apoyo comunitario.</li>
                <li>Dignidad: Aporta económicamente al bienestar de su familia.</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="donar" className="bg-[#379f64] py-16 text-white">
          <div className="mx-auto w-full max-w-4xl px-4 text-center md:px-6">
            <h2 className="text-4xl leading-tight font-bold md:text-5xl">
              ¿Será tu donación el próximo puente hacia una historia como la de Ariel?
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-sm leading-6 text-emerald-50">
              Cada aporte permite abrir oportunidades reales para niños y jóvenes. Únete a
              APANEXDA y transforma una limitación en una vida autónoma.
            </p>
            <PrimaryButton href="#top" className="mt-8 bg-[#14355a] hover:bg-[#102b4a]">
              Donar ahora
            </PrimaryButton>
          </div>
        </section>
      </main>

      <footer className="bg-[#14355a] px-4 py-8 text-xs text-blue-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 md:flex-row md:px-6">
          <p className="font-semibold">Apanexda</p>
          <p>Fundación apanexda. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
