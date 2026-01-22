import { Layout } from '@/components/layout/Layout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Target, Eye, Heart, Users, Globe, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

const problems = [
  {
    icon: Users,
    title: 'Lack of Accessible Physiotherapy',
    description: 'Many athletes and patients struggle to find qualified physiotherapists in their area, leading to delayed treatment and prolonged recovery.',
  },
  {
    icon: Globe,
    title: 'High Consultation Costs',
    description: 'Traditional physiotherapy sessions can be expensive, making consistent care unaffordable for many who need it most.',
  },
  {
    icon: Shield,
    title: 'Difficulty Tracking Recovery',
    description: 'Without proper tools, athletes find it challenging to monitor their progress and maintain continuity in their rehabilitation journey.',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Accessibility First',
    description: 'We believe everyone deserves access to quality physiotherapy care, regardless of location or economic status.',
  },
  {
    icon: Shield,
    title: 'Trust & Verification',
    description: 'Every professional on our platform is verified, ensuring you receive care from qualified experts.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'We build for our community — athletes, patients, and professionals working together for better outcomes.',
  },
];

export default function About() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: problemRef, isVisible: problemVisible } = useScrollReveal();
  const { ref: missionRef, isVisible: missionVisible } = useScrollReveal();

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding pt-32 bg-gradient-to-b from-muted/50 to-background">
        <div className="container-custom">
          <div
            ref={heroRef}
            className={cn(
              'max-w-4xl mx-auto text-center transition-all duration-700',
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              About PhysioConnect
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Building the Future of{' '}
              <span className="text-primary">Physiotherapy</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We're on a mission to make physiotherapy accessible, connected, and data-driven 
              for athletes and everyday people around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="section-padding">
        <div className="container-custom">
          <div
            ref={problemRef}
            className={cn(
              'text-center mb-16 transition-all duration-700',
              problemVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The Problem We're{' '}
              <span className="text-primary">Solving</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The physiotherapy ecosystem faces significant challenges that prevent people 
              from getting the care they need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => {
              const { ref, isVisible } = useScrollReveal(0.1);
              return (
                <div
                  key={problem.title}
                  ref={ref}
                  className={cn(
                    'card-elevated p-8 rounded-3xl text-center transition-all duration-500',
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-6">
                    <problem.icon className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{problem.title}</h3>
                  <p className="text-muted-foreground">{problem.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section-padding bg-primary/5">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Our Solution
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                PhysioConnect:{' '}
                <span className="text-primary">A Digital Bridge</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                PhysioConnect is more than just an app — it's a comprehensive ecosystem 
                that connects athletes and patients with verified physiotherapy professionals, 
                making quality care accessible and affordable.
              </p>
              <ul className="space-y-4">
                {['Affordable pricing for everyone', 'Athlete-first design philosophy', 'Professional verification system', 'Continuous recovery tracking'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="card-elevated p-8 rounded-3xl">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop"
                  alt="Physiotherapy session"
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <h3 className="text-xl font-semibold mb-2">Connecting Care</h3>
                <p className="text-muted-foreground">
                  Our platform facilitates seamless communication between patients 
                  and professionals, ensuring continuity in care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div
            ref={missionRef}
            className={cn(
              'grid md:grid-cols-2 gap-8 transition-all duration-700',
              missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <div className="card-elevated p-10 rounded-3xl">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg text-muted-foreground">
                To make physiotherapy accessible, connected, and data-driven for everyone — 
                from professional athletes to everyday people seeking better health outcomes.
              </p>
            </div>
            <div className="card-elevated p-10 rounded-3xl">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg text-muted-foreground">
                A global physiotherapy ecosystem where quality care is available to anyone, 
                anywhere — powered by technology and driven by compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our{' '}
              <span className="text-primary">Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do at PhysioConnect.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const { ref, isVisible } = useScrollReveal(0.1);
              return (
                <div
                  key={value.title}
                  ref={ref}
                  className={cn(
                    'card-elevated p-8 rounded-3xl text-center transition-all duration-500',
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
