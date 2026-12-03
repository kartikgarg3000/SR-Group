import Link from 'next/link';
import { FaCheckCircle, FaLeaf, FaMedal, FaShippingFast } from 'react-icons/fa';
import { fetchSanity } from '@/lib/sanity';
import { chemicalProductsFallback, type SiteProduct } from '@/lib/products';
import { resolveImageUrl } from '@/lib/sanityImage';
import { SanityImage } from '@/types/sanity';
import ChemicalsClientSection from '@/components/ChemicalsClientSection';

const productsQuery = `
  *[_type == "product" && business->slug.current == "sr-trade-vision"] | order(_createdAt desc){
    _id,
    name,
    description,
    category,
    image
  }
`;

type SanityProduct = {
  _id: string;
  name: string;
  description: string;
  image: SanityImage;
  category: string;
};

const features = [
  {
    icon: FaMedal,
    title: 'Uncompromising Quality',
    body: 'Strict quality controls across all industrial chemical products with rigorous testing standards.',
  },
  {
    icon: FaLeaf,
    title: 'Industry Expertise',
    body: 'Decades of experience serving paint, pharma, paper, and pesticide industries.',
  },
  {
    icon: FaShippingFast,
    title: 'Reliable Supply Chain',
    body: 'Timely delivery powered by a strong logistics network across North India and beyond.',
  },
];

const highlights = [
  '4+ decades of trusted expertise in industrial chemicals',
  "Authorized supplier to India's leading manufacturing industries",
  'Specialized formulations for paint, pharma, paper & pesticide sectors',
  'Professional grade products with technical consultation',
  'Quality assurance and compliance standards',
  'Fast and reliable pan-India delivery network',
];

function normalizeProducts(products: SiteProduct[] | SanityProduct[]): SiteProduct[] {
  return products.map((product) => ({
    _id: product._id,
    name: product.name,
    description: product.description,
    category: product.category || 'Uncategorized',
    image:
      typeof product.image === 'string'
        ? product.image
        : resolveImageUrl(product.image),
  }));
}

export default async function ChemicalsPage() {
  const remote = await fetchSanity<SanityProduct[]>(productsQuery);
  const products = normalizeProducts(
    remote && remote.length > 0 ? remote : chemicalProductsFallback
  );

  const groupedProducts: Record<string, SiteProduct[]> = products.reduce(
    (acc, product) => {
      const category = product.category || 'Uncategorized';
      if (!acc[category]) acc[category] = [];
      acc[category].push(product);
      return acc;
    },
    {} as Record<string, SiteProduct[]>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <ChemicalsClientSection groupedProducts={groupedProducts} />

      <section className="section-pad border-t border-line">
        <div className="container-site">
          <div className="mb-14 max-w-2xl md:mb-16">
            <p className="eyebrow mb-4">Why Us</p>
            <h2 className="font-display text-3xl text-ink md:text-5xl">
              Why choose SR Trade Vision
            </h2>
            <p className="mt-5 text-base leading-relaxed text-steel md:text-lg">
              Excellence through quality, performance, and reliability across our chemical products.
            </p>
          </div>

          <div className="grid gap-px bg-line md:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <article key={title} className="bg-white p-8 md:p-10">
                <Icon className="h-6 w-6 text-accent" />
                <h3 className="mt-6 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel md:text-base">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-mist">
        <div className="container-site max-w-5xl">
          <h2 className="font-display text-3xl text-ink md:text-5xl">What sets us apart</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border border-line bg-white px-5 py-4 text-sm text-steel md:text-base"
              >
                <FaCheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-20 md:py-28">
        <div className="container-site max-w-3xl text-center">
          <h2 className="font-display text-3xl text-white md:text-5xl">
            Ready for premium chemistry solutions?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/65 md:text-lg">
            Partner with SR Trade Vision for industrial chemicals, technical expertise, and
            reliable supply.
          </p>
          <Link href="/#contact" className="btn-accent mt-10">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
