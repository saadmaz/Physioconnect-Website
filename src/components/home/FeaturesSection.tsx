import { useScrollReveal } from '@/hooks/useScrollReveal';
import { 
  Search, 
  UserCheck, 
  Calendar, 
  Activity, 
  MessageCircle, 
  Award, 
  Shield, 
  Eye, 
  BarChart3, 
  Smartphone 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: Search,
    title: 'Smart Physiotherapist Discovery',
    description: 'Find the perfect physiotherapist based on specialty, location, and availability.',
  },
  {
    icon: UserCheck,
    title: 'Verified Professional Profiles',
    description: 'All professionals are verified with credentials and certifications displayed.',
  },
  {
    icon: Calendar,
    title: 'Appointment Scheduling',
    description: 'Book appointments seamlessly with real-time availability and reminders.',
  },
  {
    icon: Activity,
    title: 'Recovery & Exercise Tracking',
    description: 'Track your exercises, progress, and recovery milestones in one place.',
  },
  {
    icon: MessageCircle,
    title: 'Real-time Messaging',
    description: 'Communicate directly with your physiotherapist for quick consultations.',
  },
  {
    icon: Award,
    title: 'Professional Development',
    description: 'Physiotherapists can track CPD points and professional achievements.',
  },
  {
    icon: Shield,
    title: 'Secure Credential Verification',
    description: 'End-to-end encryption and verified credential storage for peace of mind.',
  },
  {
    icon: Eye,
    title: 'Privacy & Visibility Controls',
    description: 'Control who sees your profile and health information.',
  },
  {
    icon: BarChart3,
    title: 'Athlete Recovery Dashboard',
    description: 'Comprehensive dashboard with analytics and progress visualization.',
  },
  {
    icon: Smartphone,
    title: 'Cross-platform Access',
    description: 'Access on web and mobile — your data syncs across all devices.',
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);
  
  return (
    <div
      ref={ref}
      className={cn(
        'group card-elevated p-6 rounded-2xl transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
        <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
      </div>
      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
}

export function FeaturesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="features" className="section-padding bg-muted/30">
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
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for{' '}
            <span className="text-primary">Better Recovery</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive platform designed for athletes, patients, and physiotherapy professionals 
            to connect, communicate, and track progress seamlessly.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
