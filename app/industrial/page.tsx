import Link from 'next/link';
import { FaCheckCircle, FaLeaf, FaMedal, FaShippingFast } from 'react-icons/fa';
import { fetchSanity } from '@/lib/sanity';
import { industrialProductsFallback, type SiteProduct } from '@/lib/products';
import { resolveImageUrl } from '@/lib/sanityImage';
import { SanityImage } from '@/types/sanity';
import IndustrialClientSection from '@/components/IndustrialClientSection';

const productsQuery = `
  *[_type == "product" && business->slug.current == "sr-industrial-corp"] | order(_createdAt desc){
    _id,
    name,
    description,
    image
  }
`;

type SanityProduct = {
  _id: string;
  name: string;
  description: string;
  image: SanityImage;
};

const features = [
  {
    icon: FaMedal,
    title: 'Uncompromising Quality',
    body: 'Strict quality controls across waterproofing solutions and agricultural products.',
  },
  {
    icon: FaLeaf,
    title: 'Purity & Performance',
    body: 'Premium dry fruits sourced from trusted regions with consistent grade standards.',
  },
  {
    icon: FaShippingFast,
    title: 'Reliable Distribution',
    body: 'Dependable C&F operations and logistics that keep supply chains moving.',
  },
];

const highlights = [
  'Authorized C&F partner for waterproofing solutions',
  "Premium dry fruits sourced from India's finest regions",
  'Consistent grading and packaging standards',
  'Trusted supply relationships across North India',
  'Responsive service for bulk and institutional buyers',
  'Quality-first culture inherited from four decades of trade',
];

function normalizeProducts(products: SiteProduct[] | SanityProduct[]): SiteProduct[] {
  return products.map((product) => ({
    _id: product._id,
    name: product.name,
    description: product.description,
    image:
      typeof product.image === 'string'
        ? product.image
        : resolveImageUrl(product.image),
  }));
}

export default async function IndustrialPage() {
  const remote = await fetchSanity<SanityProduct[]>(productsQuery);
  const products = normalizeProducts(
    remote && remote.length > 0 ? remote : industrialProductsFallback
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <IndustrialClientSection products={products} />

      <section className="section-pad border-t border-line">
        <div className="container-site">
          <div className="mb-14 max-w-2xl md:mb-16">
            <p className="eyebrow mb-4">Why Us</p>
            <h2 className="font-display text-3xl text-ink md:text-5xl">
              Why choose SR Industrial Corp
            </h2>
            <p className="mt-5 text-base leading-relaxed text-steel md:text-lg">
              Excellence through quality, performance, and reliability across our portfolio.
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
            Let&apos;s discuss your next order
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/65 md:text-lg">
            From waterproofing solutions to premium dry fruits — we&apos;re ready to support your
            business.
          </p>
          <Link href="/#contact" className="btn-accent mt-10">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
