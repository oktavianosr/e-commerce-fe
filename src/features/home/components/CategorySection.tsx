import { Link } from 'react-router-dom';

const categories = [
  { icon: '/assets/images/icons/cart.svg', label: 'All Products', sub: 'Everything in One Place' },
  { icon: '/assets/images/icons/laptop.svg', label: 'Templates', sub: 'Designs Made Easy' },
  { icon: '/assets/images/icons/book.svg', label: 'Ebooks', sub: 'Read and Learn' },
  { icon: '/assets/images/icons/hat.svg', label: 'Courses', sub: 'Expand Your Skills' },
  { icon: '/assets/images/icons/pen.svg', label: 'Fonts', sub: 'Typography Selection' },
];

function CategoryCard({ icon, label, sub }: { icon: string; label: string; sub: string }) {
  return (
    <Link
      to="#"
      className="group w-fit h-fit p-[1px] rounded-2xl bg-transparent hover:[background:linear-gradient(135deg,#B05CB0,#FCB16B)] transition-all duration-300"
    >
      <div className="flex flex-col p-[18px] rounded-2xl w-[210px] bg-[linear-gradient(180deg,#1E1E1E_0%,#121212_100%)] group-active:bg-[#121212] transition-all duration-300">
        <div className="w-[58px] h-[58px] flex shrink-0 items-center justify-center">
          <img src={icon} alt={label} />
        </div>
        <div className="px-[6px] flex flex-col text-left">
          <p className="font-bold text-sm">{label}</p>
          <p className="text-xs text-belibang-grey">{sub}</p>
        </div>
      </div>
    </Link>
  );
}

export default function CategorySection() {
  return (
    <section className="container max-w-[1130px] mx-auto mb-[102px] flex flex-col gap-8">
      <h2 className="font-semibold text-[32px]">Category</h2>
      <div className="flex justify-between items-center">
        {categories.map((cat) => (
          <CategoryCard key={cat.label} {...cat} />
        ))}
      </div>
    </section>
  );
}
