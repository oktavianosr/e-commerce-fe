import ProductCard, { type Product } from '../../../components/ui/ProductCard';

const products: Product[] = [
  {
    id: 1,
    title: 'SaaS Website Master Template: Streamline Your Digital Solution',
    price: 'Rp 129,000',
    category: 'Template',
    thumbnail: '/assets/images/thumbnails/img1.png',
    authorLogo: '/assets/images/logos/framer.png',
    authorName: 'Framer',
    slug: 'saas-website-master-template',
  },
  {
    id: 2,
    title: 'SaaS Website Master Template: Streamline Your Digital Solution',
    price: 'Rp 700,000',
    category: 'Template',
    thumbnail: '/assets/images/thumbnails/img2.png',
    authorLogo: '/assets/images/logos/framer.png',
    authorName: 'Framer',
    slug: 'saas-website-master-template-2',
  },
  {
    id: 3,
    title: 'SaaS Website Essentials Your Blueprint to Success Online',
    price: 'Rp 89,000',
    category: 'Template',
    thumbnail: '/assets/images/thumbnails/img3.png',
    authorLogo: '/assets/images/logos/framer.png',
    authorName: 'Framer',
    slug: 'saas-website-essentials',
  },
  {
    id: 4,
    title: 'Vitalize - Healthcare App UI Kit',
    price: 'Rp 250,000',
    category: 'Ebook',
    thumbnail: '/assets/images/thumbnails/img4.png',
    authorLogo: '/assets/images/logos/vekotora.svg',
    authorName: 'Vektora Studio',
    slug: 'vitalize-healthcare-ui-kit',
  },
  {
    id: 5,
    title: 'WYR™ - Fintech Design System',
    price: 'Rp 88,000',
    category: 'Course',
    thumbnail: '/assets/images/thumbnails/img5.png',
    authorLogo: '/assets/images/logos/strangehelix.svg',
    authorName: 'strangehelix.bio',
    slug: 'wyr-fintech-design-system',
  },
];

export default function NewProductSection() {
  return (
    <section className="container max-w-[1130px] mx-auto mb-[102px] flex flex-col gap-8">
      <h2 className="font-semibold text-[32px]">New Product</h2>
      <div className="grid grid-cols-4 gap-[22px]">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
