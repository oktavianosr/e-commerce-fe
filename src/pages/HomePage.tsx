import { useAuthStore } from '../stores/authStore';

export default function HomePage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-semibold text-gray-900 mb-4">
        Welcome to TukuCak
      </h1>
      <p className="text-gray-500 mb-8">
        {user ? `Hello, ${user.name}!` : 'Discover products you love.'}
      </p>
    </div>
  );
}
