'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check, ArrowRight, Star, Zap, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  badge: 'Simple Pricing',
  title: 'Choose Your Plan',
  subtitle: 'Start free and scale as you grow. No hidden fees, no surprises.',
  plans: [
    {
      name: 'Starter',
      price: 'Free',
      period: 'forever',
      description: 'Perfect for individual developers and small projects',
      features: ['1,000 test runs per month', 'Basic reporting', 'Community support'],
      ctaText: 'Get Started',
      ctaHref: '/get-started',
      popular: false,
      icon: 'star',
    },
    {
      name: 'Professional',
      price: '$29',
      period: 'per month',
      description: 'Ideal for growing teams and production applications',
      features: [
        '25,000 test runs per month',
        'Advanced analytics',
        'Priority support',
        'Team collaboration',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/get-started',
      popular: true,
      icon: 'zap',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'For large organizations with specific requirements',
      features: [
        'Unlimited test runs',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantees',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact',
      popular: false,
      icon: 'shield',
    },
  ],
  featuresTitle: 'Everything You Need',
  featuresSubtitle: 'Powerful features to help you build better software',
  featuresList: [
    {
      title: 'Lightning Fast',
      description: 'Run tests in parallel with our distributed infrastructure',
      icon: 'zap',
    },
    {
      title: 'Secure by Default',
      description: 'Enterprise-grade security with SOC 2 compliance',
      icon: 'shield',
    },
    {
      title: 'Easy Integration',
      description: 'Works with your existing tools and workflows',
      icon: 'star',
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCtaClick = (href: string) => {
    navigate(href);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'zap':
        return <Zap className="h-6 w-6" />;
      case 'shield':
        return <Shield className="h-6 w-6" />;
      default:
        return <Star className="h-6 w-6" />;
    }
  };

  return (
    <section id="pricing" className="bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Badge
              variant="secondary"
              className="bg-muted text-muted-foreground px-4 py-2 text-sm font-medium mb-6"
            >
              <span data-editable="badge">{config.badge}</span>
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {config.plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 ${
                  plan.popular ? 'ring-2 ring-primary scale-105' : ''
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-6">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {getIcon(plan.icon)}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">
                      <span data-editable={`plans[${idx}].price`}>{plan.price}</span>
                    </span>
                    {plan.period && (
                      <span className="text-muted-foreground ml-2">
                        <span data-editable={`plans[${idx}].period`}>/{plan.period}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground">
                    <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">
                          <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                            {feature}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handleCtaClick(plan.ctaHref)}
                    variant={plan.popular ? 'default' : 'outline'}
                    className="w-full group"
                    data-editable-href={`plans[${idx}].ctaHref`}
                    data-href={plan.ctaHref}
                  >
                    <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features Section */}
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              <span data-editable="featuresTitle">{config.featuresTitle}</span>
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              <span data-editable="featuresSubtitle">{config.featuresSubtitle}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.featuresList.map((feature, idx) => (
              <div
                key={idx}
                className={`text-center p-6 rounded-lg bg-muted/50 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${700 + idx * 150}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    {getIcon(feature.icon)}
                  </div>
                </div>
                <h4 className="text-lg font-semibold mb-2">
                  <span data-editable={`featuresList[${idx}].title`}>{feature.title}</span>
                </h4>
                <p className="text-muted-foreground">
                  <span data-editable={`featuresList[${idx}].description`}>
                    {feature.description}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
