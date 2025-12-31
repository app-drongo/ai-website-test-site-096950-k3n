'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code, Zap, Shield, Users, Globe, Lock, Check, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  badge: 'Why Choose Us',
  title: 'Built for Modern Development Teams',
  subtitle:
    'Everything you need to streamline your testing workflow and deliver reliable software faster.',
  features: [
    {
      icon: 'Code',
      title: 'Developer-First Design',
      description:
        'Intuitive APIs and SDKs that integrate seamlessly with your existing development workflow.',
    },
    {
      icon: 'Zap',
      title: 'Lightning Fast Setup',
      description:
        'Get up and running in under 2 minutes with our automated configuration and smart defaults.',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and compliance with SOC 2, GDPR, and other industry standards.',
    },
  ],
  pricingTitle: 'Simple, Transparent Pricing',
  pricingSubtitle:
    'Choose the plan that fits your team size and needs. No hidden fees, cancel anytime.',
  plans: [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for small teams getting started',
      features: [
        'Up to 5 team members',
        '1,000 test runs per month',
        'Basic analytics',
        'Email support',
        'Standard integrations',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup',
      popular: false,
    },
    {
      name: 'Professional',
      price: '$99',
      period: '/month',
      description: 'Best for growing development teams',
      features: [
        'Up to 25 team members',
        '10,000 test runs per month',
        'Advanced analytics',
        'Priority support',
        'All integrations',
        'Custom workflows',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large organizations with specific needs',
      features: [
        'Unlimited team members',
        'Unlimited test runs',
        'Custom analytics',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact',
      popular: false,
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="h-6 w-6" />;
      case 'Zap':
        return <Zap className="h-6 w-6" />;
      case 'Shield':
        return <Shield className="h-6 w-6" />;
      case 'Users':
        return <Users className="h-6 w-6" />;
      case 'Globe':
        return <Globe className="h-6 w-6" />;
      case 'Lock':
        return <Lock className="h-6 w-6" />;
      default:
        return <Code className="h-6 w-6" />;
    }
  };

  return (
    <section id="features" className="bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Section */}
        <div className="max-w-4xl mx-auto mb-32">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className={`bg-card text-card-foreground border-border hover:bg-accent/50 transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-lg w-fit">
                      {getIcon(feature.icon)}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              <span data-editable="pricingTitle">{config.pricingTitle}</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              <span data-editable="pricingSubtitle">{config.pricingSubtitle}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {config.plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative bg-card text-card-foreground border-border transition-all duration-300 hover:shadow-lg ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${(idx + 3) * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-2">
                      <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                    </h3>
                    <div className="flex items-baseline mb-2">
                      <span className="text-3xl font-bold" data-editable={`plans[${idx}].price`}>
                        {plan.price}
                      </span>
                      <span
                        className="text-muted-foreground ml-1"
                        data-editable={`plans[${idx}].period`}
                      >
                        {plan.period}
                      </span>
                    </div>
                    <p className="text-muted-foreground">
                      <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                    onClick={() => navigate(plan.ctaHref)}
                    data-editable-href={`plans[${idx}].ctaHref`}
                    data-href={plan.ctaHref}
                  >
                    <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
