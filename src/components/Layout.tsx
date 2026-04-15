import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useUiStore } from '../stores/uiStore';

export default function Layout() {
  const toasts = useUiStore((s) => s.toasts);
  const removeToast = useUiStore((s) => s.removeToast);

  const toastColors: Record<string, string> = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    info: 'bg-gray-800',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      {toasts.length > 0 && (
        <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`${toastColors[t.type] ?? 'bg-gray-800'} text-white text-sm px-4 py-2.5 rounded-lg shadow-lg flex items-center gap-3 cursor-pointer`}
              onClick={() => removeToast(t.id)}
            >
              {t.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
