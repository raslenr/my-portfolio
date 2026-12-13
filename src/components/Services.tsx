
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Code2,
  Palette,
  TrendingUp,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const services = [
  {
    id: 'graphic-design',
    icon: Palette,
    title: 'Graphic Design',
    description: 'Build a memorable brand with a professional visual identity.',
    packages: [
      {
        name: 'Essential',
        price: 350,
        period: 'per project',
        description: 'A professional starting point for your brand.',
        features: [
          'Custom logo design',
          '2 initial concepts',
          '2 revision rounds',
          'Basic color palette',
          'PNG and JPG files',
        ],
        popular: false,
        orderPackage: 'basic',
      },
      {
        name: 'Brand Identity',
        price: 690,
        period: 'per project',
        description: 'A consistent identity across your business.',
        features: [
          'Complete logo system',
          '3 initial concepts',
          '3 revision rounds',
          'Color and typography system',
          'Brand guidelines',
          'Business card design',
          'Social media profile assets',
        ],
        popular: true,
        orderPackage: 'standard',
      },
      {
        name: 'Complete Brand',
        price: 1190,
        period: 'per project',
        description: 'A complete visual foundation for your business.',
        features: [
          'Complete brand identity',
          '5 initial concepts',
          '4 revision rounds',
          'Detailed brand guidelines',
          'Business stationery',
          'Social media templates',
          'Marketing materials',
          'Complete export package',
        ],
        popular: false,
        orderPackage: 'premium',
      },
    ],
  },
  {
    id: 'social-media',
    icon: TrendingUp,
    title: 'Social Media Management',
    description: 'Turn your social presence into a consistent growth channel.',
    packages: [
      {
        name: 'Starter',
        price: 299,
        period: 'per month',
        description: 'Stay active and consistent online.',
        features: [
          '8 posts per month',
          '1 social platform',
          'Captions and hashtags',
          'Monthly content calendar',
          'Basic monthly report',
        ],
        popular: false,
        orderPackage: 'basic',
      },
      {
        name: 'Growth',
        price: 499,
        period: 'per month',
        description: 'Build stronger engagement and visibility.',
        features: [
          '12 posts per month',
          '4 edited Reels per month',
          '2 social platforms',
          'Captions and hashtags',
          'Content calendar',
          'Community follow-up',
          'Monthly performance report',
        ],
        popular: true,
        orderPackage: 'standard',
      },
      {
        name: 'Professional',
        price: 799,
        period: 'per month',
        description: 'A more complete social media strategy.',
        features: [
          '16 posts per month',
          '6 edited Reels per month',
          '3 social platforms',
          'Content strategy',
          'Community follow-up',
          'Competitor review',
          'Monthly performance report',
          'Monthly strategy meeting',
        ],
        popular: false,
        orderPackage: 'premium',
      },
    ],
  },
  {
    id: 'web-development',
    icon: Code2,
    title: 'Web & Software Development',
    description: 'From your first website to custom digital products and platforms.',
    packages: [
      {
        name: 'Launch',
        price: 790,
        period: 'starting price',
        description: 'Get your business online professionally.',
        features: [
          'Responsive one-page website',
          'Custom visual design',
          'Contact form',
          'Mobile optimization',
          'Basic SEO setup',
          'Social media integration',
        ],
        popular: false,
      },
      {
        name: 'Business',
        price: 1490,
        period: 'starting price',
        description: 'A complete website for a growing business.',
        features: [
          'Up to 5 website pages',
          'Custom responsive design',
          'Contact and inquiry forms',
          'Basic SEO setup',
          'Social media integration',
          'Deployment assistance',
        ],
        popular: true,
      },
      {
        name: 'E-commerce',
        price: 2490,
        period: 'starting price',
        description: 'Start selling your products online.',
        features: [
          'Online product catalogue',
          'Shopping cart',
          'Checkout integration',
          'Order management',
          'Admin interface',
          'Responsive design',
          'Basic SEO setup',
        ],
        popular: false,
      },
    ],
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US').format(price);

export default function Services() {
  const [activeService, setActiveService] = useState('graphic-design');

  const selectedService =
    services.find((service) => service.id === activeService) ?? services[0];

  const Icon = selectedService.icon;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#08090c] py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-yellow-400/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-blue-500/[0.05] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <Badge className="mb-6 border border-yellow-400/20 bg-yellow-400/10 px-4 py-1.5 text-yellow-300 hover:bg-yellow-400/10">
            WHAT I CAN DO FOR YOU
          </Badge>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Build your brand.
            <span className="block text-yellow-400">Grow your business.</span>
            Engineer what’s next.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Creative design, strategic marketing and custom digital products —
            built to help ambitious businesses move forward.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {services.map((service) => {
            const ServiceIcon = service.icon;
            const isActive = activeService === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveService(service.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'border-yellow-400 bg-yellow-400 text-black shadow-[0_0_30px_rgba(250,204,21,0.12)]'
                    : 'border-white/10 bg-white/[0.03] text-gray-400 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <ServiceIcon className="h-4 w-4" />
                {service.title}
              </button>
            );
          })}
        </div>

        <div className="mb-9 text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-400/20 bg-yellow-400/10">
            <Icon className="h-7 w-7 text-yellow-400" />
          </div>

          <h3 className="text-2xl font-bold sm:text-3xl">
            {selectedService.title}
          </h3>

          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            {selectedService.description}
          </p>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {selectedService.packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`relative flex flex-col overflow-visible rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                pkg.popular
                  ? 'border-yellow-400/50 bg-[#15150f] shadow-[0_0_45px_rgba(250,204,21,0.07)]'
                  : 'border-white/10 bg-[#111216] hover:border-white/20'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="whitespace-nowrap border border-yellow-300/30 bg-yellow-400 px-4 py-1 text-xs font-bold text-black hover:bg-yellow-400">
                    MOST POPULAR
                  </Badge>
                </div>
              )}

              <CardHeader className="px-7 pb-5 pt-9">
                <CardTitle className="text-xl font-semibold text-white">
                  {pkg.name}
                </CardTitle>

                <CardDescription className="min-h-10 pt-2 leading-6 text-gray-400">
                  {pkg.description}
                </CardDescription>

                <div className="pt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {formatPrice(pkg.price)}
                    </span>
                    <span className="text-sm font-semibold text-yellow-400">
                      DT
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{pkg.period}</p>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col px-7 pb-7">
                <div className="mb-6 h-px bg-white/10" />

                <ul className="flex-1 space-y-4">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-5 text-gray-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-yellow-400/10">
                        <Check className="h-3 w-3 text-yellow-400" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={
                    selectedService.id === 'web-development'
                      ? '/order?service=custom&package=consultation'
                      : `/order?service=${selectedService.id}&package=${pkg.orderPackage}`
                  }
                  className="mt-8 block"
                >
                  <Button
                    className={`group h-12 w-full rounded-xl font-semibold transition-all ${
                      pkg.popular
                        ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                        : 'border border-white/15 bg-white/[0.05] text-white hover:border-yellow-400/40 hover:bg-white/10'
                    }`}
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-4xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center sm:p-10">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/10">
            <Code2 className="h-6 w-6 text-yellow-400" />
          </div>

          <h3 className="text-2xl font-bold text-white">
            Need something more ambitious?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Custom web applications, SaaS platforms, business automation and
            tailored digital solutions. Let’s discuss your idea and define
            the right scope.
          </p>

          <Link
            to="/order?service=custom&package=consultation"
            className="mt-7 inline-block"
          >
            <Button className="h-12 rounded-xl bg-yellow-400 px-7 font-semibold text-black hover:bg-yellow-300">
              Request a Custom Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-gray-500">
          Prices are in Tunisian dinars (DT). Website prices are starting
          prices. Final pricing depends on the agreed scope and requirements.
          Hosting, domains, advertising spend and third-party subscriptions
          are not included unless explicitly stated. Video editing requires
          client-provided footage. All deliverables and revisions are agreed
          before work begins.
        </p>
      </div>
    </section>
  );
}
