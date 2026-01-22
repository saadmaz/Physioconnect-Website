import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Free',
    description: 'Perfect for getting started',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Basic profile creation',
      'Browse physiotherapists',
      'Limited messaging (5/month)',
      'Basic exercise tracking',
      'Community support',
    ],
    highlighted: false,
    cta: 'Get Started',
  },
  {
    name: 'Pro Athlete',
    description: 'For serious athletes',
    monthlyPrice: 19,
    yearlyPrice: 190,
    features: [
      'Everything in Free',
      'Advanced recovery dashboard',
      'Unlimited messaging',
      'Video consultations',
      'Personalized exercise plans',
      'Progress analytics',
      'Priority booking',
    ],
    highlighted: true,
    cta: 'Start Pro Trial',
  },
  {
    name: 'Professional',
    description: 'For physiotherapists',
    monthlyPrice: 49,
    yearlyPrice: 490,
    features: [
      'Professional dashboard',
      'Client management',
      'Appointment scheduling',
      'CPD tracking',
      'Analytics & insights',
      'Credential verification',
      'Marketing tools',
      'Priority support',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="pricing" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div
          ref={ref}
          className={cn(
            'text-center max-w-3xl mx-auto mb-12 transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Simple, Transparent{' '}
            <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that best fits your needs. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={cn('text-sm font-medium', !isYearly && 'text-primary')}>
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={cn(
              'relative w-14 h-7 rounded-full transition-colors',
              isYearly ? 'bg-primary' : 'bg-muted'
            )}
          >
            <span
              className={cn(
                'absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform',
                isYearly && 'translate-x-7'
              )}
            />
          </button>
          <span className={cn('text-sm font-medium flex items-center gap-2', isYearly && 'text-primary')}>
            Yearly
            <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 text-xs font-medium">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const { ref: cardRef, isVisible: cardVisible } = useScrollReveal(0.1);
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            
            return (
              <div
                key={plan.name}
                ref={cardRef}
                className={cn(
                  'relative rounded-3xl p-8 transition-all duration-500',
                  plan.highlighted
                    ? 'bg-primary text-primary-foreground scale-105 shadow-glow'
                    : 'card-elevated',
                  cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-yellow-400 text-yellow-900 text-sm font-medium flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Best Value
                  </div>
                )}
                
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <p className={cn(
                  'text-sm mb-6',
                  plan.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'
                )}>
                  {plan.description}
                </p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold">
                    ${price}
                  </span>
                  {price > 0 && (
                    <span className={cn(
                      'text-sm',
                      plan.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    )}>
                      /{isYearly ? 'year' : 'month'}
                    </span>
                  )}
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={cn(
                        'w-5 h-5 shrink-0 mt-0.5',
                        plan.highlighted ? 'text-primary-foreground' : 'text-primary'
                      )} />
                      <span className={cn(
                        'text-sm',
                        plan.highlighted ? 'text-primary-foreground/90' : 'text-muted-foreground'
                      )}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/signup">
                  <Button
                    className={cn(
                      'w-full',
                      plan.highlighted
                        ? 'bg-white text-primary hover:bg-white/90'
                        : 'bg-primary text-primary-foreground hover:bg-primary-hover'
                    )}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
