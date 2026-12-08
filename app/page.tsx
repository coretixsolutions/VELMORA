import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Aurora Lamp",
    price: "$129",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    tag: "Lighting",
  },
  {
    name: "Velmora Chair",
    price: "$349",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb3cfb237?w=600&q=80",
    tag: "Furniture",
  },
  {
    name: "Stone Vase",
    price: "$79",
    image:
      "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&q=80",
    tag: "Decor",
  },
  {
    name: "Linen Throw",
    price: "$95",
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80",
    tag: "Textiles",
  },
];

const features = [
  {
    title: "Considered Design",
    text: "Every piece is crafted with restraint, proportion, and material honesty.",
  },
  {
    title: "Built to Last",
    text: "Durable finishes and timeless silhouettes that age gracefully.",
  },
  {
    title: "Quiet Delivery",
    text: "Carbon-conscious packaging and careful, unhurried fulfillment.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gray-200">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-gray-300 px-3 py-1 text-xs uppercase tracking-widest text-gray-600">
              VELMORA
            </span>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
              Objects for a quieter home.
            </h1>
            <p className="max-w-lg text-lg text-gray-600">
              A considered collection of furniture, lighting, and decor — designed
              to bring calm, clarity, and warmth to everyday living.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#collection"
                className="rounded-md bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700"
              >
                Explore Collection
              </Link>
              <Link
                href="#about"
                className="rounded-md border border-gray-300 px-5 py-3 text-sm font-medium hover:bg-gray-50"
              >
                Our Approach
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80"
              alt="VELMORA living space"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Collection</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight">
              Signature Pieces
            </h2>
          </div>
          <Link href="#" className="text-sm text-gray-500 hover:text-gray-900">
            View all
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.name}
              className="group overflow-hidden rounded-xl border border-gray-200"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  {p.tag}
                </p>
                <h3 className="mt-1 font-medium">{p.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="about" className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium text-gray-500">Our approach</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight">
            Designed with intention.
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="space-y-2">
                <h3 className="text-lg font-medium">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Visit the showroom.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Experience the collection in person. By appointment, Monday to Saturday.
        </p>
        <Link
          href="#"
          className="mt-6 inline-block rounded-md bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700"
        >
          Book a Visit
        </Link>
      </section>

      <footer className="border-t border-gray-200 py-8 text-center text-xs text-gray-500">
        © 2026 VELMORA by Coretix Solutions. Demo showcase.
      </footer>
    </main>
  );
}