import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function HomePage() {
  return (
    <div>
      <h1
        className={cn(
          'rounded-lg bg-[var(--secondary)] font-bold text-2xl text-[var(--primary)]'
        )}
      >
        Home Page
      </h1>
      <Button className={cn('bg-[var(--primary)]')}>Hello </Button>
    </div>
  );
}

export default HomePage;
