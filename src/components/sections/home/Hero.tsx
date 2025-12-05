'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Rocket, Star, Users, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Build the Future with AI-Powered SaaS',
  subtitle:
    'Transform your business with cutting-edge technology that scales automatically and delivers results in minutes, not months.',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  heroImageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  heroImageAlt: 'Modern tech workspace with multiple screens showing analytics',
  trustBadge: 'Trusted by 50,000+ companies',
  features: ['AI-Powered Automation', 'Real-time Analytics', 'Enterprise Security'],
  stats: [
    { value: '99.9%', label: 'Uptime' },
    { value: '10M+', label: 'API Calls/Day' },
    { value: '500ms', label: 'Response Time' },
  ],
  socialProof: [
    {
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=50&fit=crop&crop=center',
    },
    {
      name: 'InnovateLab',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=50&fit=crop&crop=center',
    },
    {
      name: 'DataFlow',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=50&fit=crop&crop=center',
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % config.features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [config.features.length]);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="py-20 lg:py-32">
          {/* Trust badge */}
          <div className="flex justify-center mb-8">
            <Badge variant="secondary" className="bg-muted text-muted-foreground px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              <span data-editable="trustBadge">{config.trustBadge}</span>
            </Badge>
          </div>

          <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
            {/* Left column - Content */}
            <div
              className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span data-editable="title">{config.title}</span>
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </p>
              </div>

              {/* Rotating features */}
              <div className="flex items-center space-x-3">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  Now with:{' '}
                  <span className="text-primary font-semibold transition-all duration-500">
                    <span data-editable={`features[${currentFeature}]`}>
                      {config.features[currentFeature]}
                    </span>
                  </span>
                </span>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg group"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="px-8 py-6 text-lg border-border hover:bg-accent hover:text-accent-foreground"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                {config.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-primary">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column - Hero image */}
            <div
              className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />

                <Card className="bg-card text-card-foreground border-border shadow-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative">
                      <Image
                        src={config.heroImageUrl}
                        alt={config.heroImageAlt}
                        data-editable-src="heroImageUrl"
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover"
                        priority
                      />

                      {/* Floating feature badges */}
                      <div className="absolute top-4 right-4 space-y-2">
                        <Badge className="bg-primary text-primary-foreground shadow-lg">
                          <Shield className="w-3 h-3 mr-1" />
                          Secure
                        </Badge>
                        <Badge className="bg-accent text-accent-foreground shadow-lg">
                          <Rocket className="w-3 h-3 mr-1" />
                          Fast
                        </Badge>
                      </div>

                      {/* Performance indicator */}
                      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">Performance: 98%</span>
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Social proof */}
          <div className="mt-20 pt-12 border-t border-border">
            <p className="text-center text-sm text-muted-foreground mb-8">
              Trusted by leading companies worldwide
            </p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              {config.socialProof.map((company, idx) => (
                <div key={idx} className="grayscale hover:grayscale-0 transition-all duration-300">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    data-editable-src={`socialProof[${idx}].logo`}
                    width={100}
                    height={50}
                    className="h-8 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
