import Image from "next/image";

const previewImages = [
  "/photos/grad-01.svg",
  "/photos/grad-03.svg",
  "/photos/grad-05.svg",
  "/photos/grad-07.svg",
];

const googleDrivePortfolioUrl =
  "https://drive.google.com/drive/folders/1OaOzCdxLjlZfbh7Ae8HevPGDTrBDBOAJ?usp=sharing";

export default function PortfolioPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:px-10 md:py-16">
      <section className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          Portfolio
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Browse a larger collection of graduation sessions in the full Google
          Drive gallery.
        </p>
        <a
          href={googleDrivePortfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Open Full Google Drive Portfolio
        </a>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {previewImages.map((src, index) => (
          <div key={src} className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src={src}
              alt={`Portfolio preview ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </section>
    </main>
  );
}
