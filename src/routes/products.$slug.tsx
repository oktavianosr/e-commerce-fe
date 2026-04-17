import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/products/$slug')({
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  return <div>Product: {slug} (coming soon)</div>;
}
