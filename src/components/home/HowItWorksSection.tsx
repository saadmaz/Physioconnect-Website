import { useScrollReveal } from '@/hooks/useScrollReveal';
import { UserPlus, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Your Profile',
    description: 'Sign up and build your personalized profile. Athletes add their sport and goals, professionals add their credentials.',
  },
  {
    icon: Users,
    step: '02',
    title: 'Connect with Professionals',
    description: 'Browse verified physiotherapists, read reviews, and book appointments that fit your schedule.',
  },
  {
    icon: TrendingUp,
    step: '03',
    title: 'Track Recovery & Performance',
    description: 'Log exercises, track progress, and get insights on your recovery journey with our intuitive dashboard.',
  },
];

export function HowItWorksSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="how-it-works" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div
          ref={ref}
          className={cn(
            'text-center max-w-3xl mx-auto mb-16 transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Three Simple Steps to{' '}
            <span className="text-primary">Better Health</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting started with PhysioConnect is easy. Follow these simple steps 
            and begin your recovery journey today.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2" />
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const { ref: stepRef, isVisible: stepVisible } = useScrollReveal(0.2);
              
              return (
                <div
                  key={step.step}
                  ref={stepRef}
                  className={cn(
                    'relative transition-all duration-700',
                    stepVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="card-elevated p-8 rounded-3xl text-center relative z-10">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                      <step.icon className="w-10 h-10 text-primary" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                  
                  {/* Arrow (hidden on last item) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-6 w-12 h-12 items-center justify-center z-20">
                      <ArrowRight className="w-6 h-6 text-primary" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
