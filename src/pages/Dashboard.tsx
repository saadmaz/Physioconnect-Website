import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  Activity, 
  Calendar, 
  MessageCircle, 
  TrendingUp, 
  User, 
  Settings, 
  LogOut,
  Sun,
  Moon,
  Search,
  Bell,
  BarChart3,
  Clock,
  Target,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const quickStats = [
  { icon: Calendar, label: 'Upcoming Sessions', value: '3', color: 'bg-blue-500/10 text-blue-600' },
  { icon: TrendingUp, label: 'Recovery Progress', value: '78%', color: 'bg-green-500/10 text-green-600' },
  { icon: MessageCircle, label: 'Unread Messages', value: '5', color: 'bg-purple-500/10 text-purple-600' },
  { icon: Target, label: 'Goals Completed', value: '12', color: 'bg-orange-500/10 text-orange-600' },
];

const recentActivity = [
  { type: 'session', title: 'Session with Dr. Chen', time: '2 hours ago', icon: Calendar },
  { type: 'message', title: 'New message from your physio', time: '4 hours ago', icon: MessageCircle },
  { type: 'exercise', title: 'Completed daily exercises', time: 'Yesterday', icon: Activity },
  { type: 'milestone', title: 'Reached 75% recovery milestone', time: '2 days ago', icon: Award },
];

const upcomingAppointments = [
  { name: 'Dr. Sarah Chen', specialty: 'Sports Rehabilitation', date: 'Tomorrow', time: '2:00 PM' },
  { name: 'Dr. Michael Park', specialty: 'Orthopedic Therapy', date: 'Friday', time: '10:30 AM' },
];

export default function Dashboard() {
  const { user, logout, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Navigation */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">P</span>
              </div>
              <span className="font-semibold hidden sm:block">PhysioConnect</span>
            </Link>

            {/* Search */}
            <div className="flex-1 max-w-md mx-4 hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  className="pl-9 h-10 rounded-xl bg-muted/50"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Sun className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
              <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              </button>
              <div className="w-px h-6 bg-border mx-2" />
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={logout} className="ml-2">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom py-8">
        {/* Welcome Banner */}
        <div className="bg-primary rounded-3xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_100%/0.05)_1px,transparent_1px)] bg-[size:2rem_2rem]" />
          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-primary-foreground/80">
              Track your recovery progress and manage your appointments.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat) => (
            <div key={stat.label} className="card-elevated p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recovery Progress */}
          <div className="lg:col-span-2 card-elevated p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Recovery Progress</h2>
              <Button variant="ghost" size="sm">
                View Details
              </Button>
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'Mobility', value: 85, color: 'bg-blue-500' },
                { label: 'Strength', value: 72, color: 'bg-green-500' },
                { label: 'Flexibility', value: 90, color: 'bg-purple-500' },
                { label: 'Endurance', value: 65, color: 'bg-orange-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={cn('h-full rounded-full transition-all duration-1000', item.color)}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="card-elevated p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Upcoming Sessions</h2>
              <Button variant="ghost" size="sm">
                See All
              </Button>
            </div>
            
            <div className="space-y-4">
              {upcomingAppointments.map((apt, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium">{apt.name}</p>
                      <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {apt.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {apt.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 card-elevated p-6 rounded-2xl">
          <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-4 hover:bg-muted/50 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Calendar, label: 'Book Session', color: 'bg-blue-500' },
            { icon: MessageCircle, label: 'Message Physio', color: 'bg-purple-500' },
            { icon: Activity, label: 'Log Exercise', color: 'bg-green-500' },
            { icon: BarChart3, label: 'View Analytics', color: 'bg-orange-500' },
          ].map((action) => (
            <button
              key={action.label}
              className="card-elevated p-6 rounded-2xl text-center hover:shadow-card-hover transition-all group"
            >
              <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors', action.color)}>
                <action.icon className="w-7 h-7 text-white" />
              </div>
              <p className="font-medium group-hover:text-primary transition-colors">{action.label}</p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
