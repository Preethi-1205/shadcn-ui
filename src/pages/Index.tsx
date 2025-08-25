import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  MessageSquare, 
  Settings, 
  FileText, 
  Palette, 
  Accessibility,
  ArrowRight,
  Zap,
  Shield,
  Smartphone
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function WelcomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'RGP Growth Engine',
      description: 'Advanced AI-powered growth prediction and analysis'
    },
    {
      icon: FileText,
      title: 'Growth Templates',
      description: 'Pre-built templates for common growth scenarios and predictions'
    },
    {
      icon: Settings,
      title: 'Advanced Analytics',
      description: 'Fine-tune prediction parameters and analysis depth'
    },
    {
      icon: MessageSquare,
      title: 'Interactive Interface',
      description: 'Conversational AI interface for growth insights and recommendations'
    },
    {
      icon: Palette,
      title: 'Theme Support',
      description: 'Dark/light themes with system preference detection'
    },
    {
      icon: Accessibility,
      title: 'Accessibility First',
      description: 'WCAG compliant with full keyboard navigation'
    }
  ];

  const techStack = [
    'React + TypeScript',
    'Tailwind CSS',
    'Shadcn/ui',
    'Framer Motion',
    'React Query'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Real-time Growth Predictor AI (RGP)</h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button onClick={() => navigate('/ai')} className="gap-2">
              Launch Interface
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="space-y-4">
            <Badge variant="outline" className="px-4 py-2 text-sm">
              📈 Real-time Growth Analytics Platform
            </Badge>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              RGP Growth Engine
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced real-time growth prediction and analytics platform powered by AI. 
              Get insights, predictions, and actionable recommendations for your business growth.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="h-4 w-4 text-yellow-500" />
              High Performance
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-green-500" />
              WCAG Compliant
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Smartphone className="h-4 w-4 text-blue-500" />
              Mobile First
            </div>
          </div>

          <Button 
            size="lg" 
            onClick={() => navigate('/ai')}
            className="gap-2 text-lg px-8 py-6"
          >
            Try the Interface
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Key Features</h3>
          <p className="text-lg text-muted-foreground">
            Comprehensive growth prediction platform with advanced AI capabilities
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-4">Built With Modern Technologies</h3>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech, index) => (
            <Badge key={index} variant="secondary" className="px-4 py-2">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground">
            Real-time Growth Predictor AI (RGP) • Built with ❤️ for accessibility and modern UX
          </p>
        </div>
      </footer>
    </div>
  );
}
