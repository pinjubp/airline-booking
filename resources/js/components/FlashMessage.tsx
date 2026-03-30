import { usePage } from '@inertiajs/react';
import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';


interface FlashMessageProps {
  type?: 'success' | 'error' | 'info';
  duration?: number;
}

export default function FlashMessage({ type = 'success', duration = 5000 }: FlashMessageProps) {
  const { flash } = usePage().props as any;
  const [isVisible, setIsVisible] = useState(false);

  // Whenever a new flash message arrives, show it and start the timer
  useEffect(() => {
    if (flash[type]) {
      setIsVisible(true); // ✅ safe here, because it only runs when flash[type] changes
      const timer = setTimeout(() => setIsVisible(false), duration);
      return () => clearTimeout(timer);
    }
  }, [flash[type], duration]);

  if (!isVisible || !flash[type]) return null;

  return (
    <Alert
      key={flash[type]}
      className={`mb-6 relative ${
        type === 'success'
          ? 'border-green-500 bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 '
          : type === 'error'
          ? 'border-red-500 bg-red-50 dark:bg-red-950/20 text-red-700 text-red-700'
          : 'border-blue-500 bg-blue-50 dark:bg-blue-950/20 text-blue-700 text-blue-700'
      }`}
    >
      <CheckCircle2 className="h-4 w-4 stroke-green-600" />
      <AlertTitle>
        {type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info'}
      </AlertTitle>
      <AlertDescription>{flash[type]}</AlertDescription>

      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-4 opacity-70 hover:opacity-100"
      >
        <X className="h-4 w-4" />
      </button>
    </Alert>
  );
}