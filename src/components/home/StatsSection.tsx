import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';
import { useEffect } from 'react';
import { Users, UserCheck, Award, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { icon: UserCheck, value: 500, suffix: '+', label: 'Verified Professionals' },
  { icon: Users, value: 10000, suffix: '+', label: 'Athletes Supported' },
  { icon: Award, value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { icon: TrendingUp, value: 50000, suffix: '+', label: 'Sessions Completed' },
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.2);
  const { count, start } = useCountUp(stat.value, 2000, true);

  useEffect(() => {
    if (isVisible) {
      start();
    }
  }, [isVisible, start]);

  return (
    <div
      ref={ref}
      className={cn(
        'text-center transition-all duration-700',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
        <stat.icon className="w-8 h-8 text-primary" />
      </div>
      <p className="text-4xl md:text-5xl font-bold text-foreground mb-2">
        {count.toLocaleString()}{stat.suffix}
      </p>
      <p className="text-muted-foreground">{stat.label}</p>
    </div>
  );
}

export function StatsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding bg-primary/5">
      <div className="container-custom">
        <div
          ref={ref}
          className={cn(
            'text-center mb-16 transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Athletes &{' '}
            <span className="text-primary">Professionals</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of athletes and physiotherapists who trust PhysioConnect 
            for their recovery and practice management needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
