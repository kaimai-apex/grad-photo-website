import Image from "next/image";
import Link from "next/link";

const featuredPhotos = [
  "/photos/grad-01.svg",
  "/photos/grad-02.svg",
  "/photos/grad-03.svg",
  "/photos/grad-04.svg",
  "/photos/grad-05.svg",
  "/photos/grad-06.svg",
  "/photos/grad-07.svg",
  "/photos/grad-08.svg",
];

const calendlyLink = "https://calendly.com/kaimaifoto/30min";
const portfolioLink =
  "https://drive.google.com/drive/folders/1OaOzCdxLjlZfbh7Ae8HevPGDTrBDBOAJ?usp=sharing";
const email = "kaimaifoto@gmail.com";
const phone = "(215) 681-9267";
const instagramUrl = "https://www.instagram.com/kaimaiphotography/";
const instagramHandle = "kaimaiphotography";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 py-12 md:px-10 md:py-16">
      <section className="grid gap-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:grid-cols-2 md:items-center md:p-12">
        <div className="space-y-5">
          <p className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
            Graduation Photography
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Graduation Photos by Kai
          </h1>
          <p className="max-w-xl text-lg text-slate-600">
            Capture your milestone with timeless, high-quality photos.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/portfolio"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              View Portfolio
            </Link>
            <a
              href={calendlyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Book a Session
            </a>
          </div>
        </div>
        <div className="relative h-72 overflow-hidden rounded-2xl md:h-96">
          <Image
            src="/photos/grad-hero.svg"
            alt="Graduate holding flowers in cap and gown"
            fill
            priority
            className="object-cover"
          />
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Featured Photos
          </h2>
          <p className="text-slate-600">
            A preview of recent graduation sessions.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featuredPhotos.map((src, index) => (
            <div
              key={src}
              className="relative aspect-[4/5] overflow-hidden rounded-xl bg-slate-100"
            >
              <Image
                src={src}
                alt={`Graduation portfolio sample ${index + 1}`}
                fill
                className="object-cover transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">About Kai</h2>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          Hi, I&apos;m Kai — I specialize in graduation photography that captures
          authentic moments and personality. My sessions are relaxed, guided, and
          designed to help you look and feel your best on one of the most
          meaningful days of your life.
        </p>
      </section>

      <section className="rounded-3xl bg-slate-900 p-8 text-white md:p-10">
        <h2 className="text-3xl font-semibold tracking-tight">
          Ready to book your graduation shoot?
        </h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          Reserve your preferred date and let&apos;s create photos you&apos;ll be proud
          to share for years.
        </p>
        <a
          href={calendlyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
        >
          Schedule Now
        </a>
      </section>

      <section
        id="contact"
        className="grid gap-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:grid-cols-4 md:p-10"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Contact
        </h2>
        <div className="text-slate-600">
          <p className="font-medium text-slate-900">Email</p>
          <a href={`mailto:${email}`} className="hover:text-slate-900">
            {email}
          </a>
        </div>
        <div className="text-slate-600">
          <p className="font-medium text-slate-900">Phone</p>
          <a href="tel:+12156819267" className="hover:text-slate-900">
            {phone}
          </a>
        </div>
        <div className="text-slate-600">
          <p className="font-medium text-slate-900">Full Portfolio</p>
          <a
            href={portfolioLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900"
          >
            View Google Drive Gallery
          </a>
        </div>
        <div className="text-slate-600">
          <p className="font-medium text-slate-900">Instagram</p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900"
          >
            @{instagramHandle}
          </a>
        </div>
      </section>
    </main>
  );
}
