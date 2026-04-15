import { Link } from 'react-router-dom';

export interface Product {
  id: number;
  title: string;
  price: string;
  category: string;
  thumbnail: string;
  authorLogo: string;
  authorName: string;
  slug: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col rounded-[18px] bg-[#181818] overflow-hidden">
      <Link to={`/products/${product.slug}`} className="relative w-full h-[180px] flex shrink-0 overflow-hidden">
        <img src={product.thumbnail} className="w-full h-full object-cover" alt={product.title} />
        <p className="backdrop-blur bg-black/30 rounded-[4px] p-[4px_8px] absolute top-3 right-[14px] z-10 text-sm">
          {product.price}
        </p>
      </Link>

      <div className="p-[10px_14px_12px] h-full flex flex-col justify-between gap-[14px]">
        <div className="flex flex-col gap-1">
          <Link to={`/products/${product.slug}`} className="font-semibold line-clamp-2 hover:line-clamp-none">
            {product.title}
          </Link>
          <p className="bg-[#2A2A2A] font-semibold text-xs text-belibang-grey rounded-[4px] p-[4px_6px] w-fit">
            {product.category}
          </p>
        </div>
        <div className="flex items-center gap-[6px]">
          <div className="w-6 h-6 flex shrink-0 items-center justify-center rounded-full overflow-hidden">
            <img src={product.authorLogo} className="w-full h-full object-cover" alt={product.authorName} />
          </div>
          <span className="font-semibold text-xs text-belibang-grey">{product.authorName}</span>
        </div>
      </div>
    </div>
  );
}
