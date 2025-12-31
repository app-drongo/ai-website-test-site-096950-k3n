'use client';

import Hero from '@/components/sections/home/Hero';
import Features from '@/components/sections/home/Features';
import Pricing from '@/components/sections/home/Pricing';

const DEFAULT_HOMEPAGE = {
  heroTitle: 'Transform Your Business Today',
  heroSubtitle:
    'Streamline operations and boost productivity with our comprehensive business solutions',
  heroCta: 'Get Started Free',
  heroCtaHref: '/signup',
  heroImageUrl:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=800&fit=crop&q=80',
  heroImageAlt: 'Modern business team collaborating',

  featuresTitle: 'Everything You Need to Succeed',
  featuresSubtitle: 'Powerful features designed to help your business grow and thrive',
  features: [
    {
      title: 'Advanced Analytics',
      description:
        'Get deep insights into your business performance with real-time analytics and reporting',
      icon: 'BarChart3',
    },
    {
      title: 'Team Collaboration',
      description:
        'Seamlessly work together with built-in communication and project management tools',
      icon: 'Users',
    },
    {
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee for peace of mind',
      icon: 'Shield',
    },
  ],

  pricingTitle: 'Simple, Transparent Pricing',
  pricingSubtitle: 'Choose the plan that fits your business needs',
  plans: [
    {
      name: 'Starter',
      price: 29,
      period: 'month',
      description: 'Perfect for small teams getting started',
      features: ['Up to 5 users', '10GB storage', 'Basic analytics', 'Email support'],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=starter',
      popular: false,
    },
    {
      name: 'Professional',
      price: 79,
      period: 'month',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 25 users',
        '100GB storage',
        'Advanced analytics',
        'Priority support',
        'Custom integrations',
      ],
      ctaText: 'Get Started',
      ctaHref: '/signup?plan=professional',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 199,
      period: 'month',
      description: 'For large organizations',
      features: [
        'Unlimited users',
        '1TB storage',
        'Custom analytics',
        '24/7 phone support',
        'Dedicated account manager',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact',
      popular: false,
    },
  ],
} as const;

type HomePageProps = Partial<typeof DEFAULT_HOMEPAGE>;

export default function HomePage(props: HomePageProps) {
  const config = { ...DEFAULT_HOMEPAGE, ...props };

  return (
    <main className="bg-background text-foreground">
      <section id="hero" className="min-h-screen">
        <Hero
          title={config.heroTitle}
          subtitle={config.heroSubtitle}
          ctaText={config.heroCta}
          ctaHref={config.heroCtaHref}
          imageUrl={config.heroImageUrl}
          imageAlt={config.heroImageAlt}
        />
      </section>

      <section id="features" className="py-20 bg-muted/30">
        <Features
          title={config.featuresTitle}
          subtitle={config.featuresSubtitle}
          features={config.features}
        />
      </section>

      <section id="pricing" className="py-20">
        <Pricing
          title={config.pricingTitle}
          subtitle={config.pricingSubtitle}
          plans={config.plans}
        />
      </section>
    </main>
  );
}
