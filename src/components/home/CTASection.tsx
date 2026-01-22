import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowRight, Shield, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const trustPoints = [
  { icon: Shield, text: 'HIPAA Compliant' },
  { icon: Clock, text: '24/7 Support' },
  { icon: Award, text: 'Verified Professionals' },
];

export function CTASection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_100%/0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="container-custom relative z-10">
        <div
          ref={ref}
          className={cn(
            'text-center max-w-3xl mx-auto transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your{' '}
            <span className="underline decoration-primary-foreground/30 underline-offset-8">Recovery Journey?</span>
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Join thousands of athletes and physiotherapists already using PhysioConnect. 
            Start your free trial today — no credit card required.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2 px-8">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Learn More
              </Button>
            </Link>
          </div>
          
          {/* Trust Points */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            {trustPoints.map((point) => (
              <div key={point.text} className="flex items-center gap-2 text-primary-foreground/80">
                <point.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{point.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
