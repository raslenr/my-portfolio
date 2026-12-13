
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Mail,
  User,
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { supabase } from '@/lib/supabaseClient';

type ServiceType = 'graphic' | 'social' | 'custom';
type PackageType = 'basic' | 'standard' | 'premium' | 'consultation';

const prices: Record<string, Partial<Record<PackageType, number>>> = {
  graphic: {
    basic: 350,
    standard: 690,
    premium: 1190,
  },
  social: {
    basic: 299,
    standard: 499,
    premium: 799,
  },
};

const serviceNames: Record<ServiceType, string> = {
  graphic: 'Graphic Design',
  social: 'Social Media Management',
  custom: 'Custom Development / Consultation',
};

const packageNames: Record<PackageType, string> = {
  basic: 'Essential / Starter',
  standard: 'Brand Identity / Growth',
  premium: 'Complete Brand / Professional',
  consultation: 'Custom Quote',
};

function getOrderParams(search: string) {
  const params = new URLSearchParams(search);

  const requestedService = params.get('service')?.toLowerCase() ?? 'graphic';
  const requestedPackage = params.get('package')?.toLowerCase() ?? 'basic';

  const serviceMap: Record<string, ServiceType> = {
    graphic: 'graphic',
    'graphic-design': 'graphic',
    social: 'social',
    'social-media': 'social',
    custom: 'custom',
    'web-development': 'custom',
  };

  const service = serviceMap[requestedService] ?? 'graphic';

  const validPackages: PackageType[] = [
    'basic',
    'standard',
    'premium',
    'consultation',
  ];

  let packageType: PackageType = validPackages.includes(
    requestedPackage as PackageType,
  )
    ? (requestedPackage as PackageType)
    : 'basic';

  if (service === 'custom') {
    packageType = 'consultation';
  } else if (packageType === 'consultation') {
    packageType = 'basic';
  }

  return { service, packageType };
}

const OrderForm = () => {
  const location = useLocation();

  const initialParams = getOrderParams(location.search);

  const [service, setService] = useState<ServiceType>(initialParams.service);
  const [packageType, setPackageType] = useState<PackageType>(
    initialParams.packageType,
  );

  const [projectTitle, setProjectTitle] = useState('');
  const [requirements, setRequirements] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('paypal');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const params = getOrderParams(location.search);
    setService(params.service);
    setPackageType(params.packageType);
  }, [location.search]);

  const price = prices[service]?.[packageType] ?? null;
  const isCustomQuote = price === null;

  const formattedPrice =
    price === null
      ? 'Custom quote'
      : `${new Intl.NumberFormat('en-US').format(price)} DT`;

  const handleServiceChange = (value: string) => {
    const nextService = value as ServiceType;

    setService(nextService);

    if (nextService === 'custom') {
      setPackageType('consultation');
    } else if (packageType === 'consultation') {
      setPackageType('basic');
    }
  };

  const resetForm = () => {
    setProjectTitle('');
    setRequirements('');
    setTimeline('');
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setPaymentMethod('paypal');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    const newOrder = {
      order_id: uuidv4(),
      name: name.trim(),
      email: email.trim(),
      service,
      package: packageType,
      details: requirements.trim(),
      project_title: projectTitle.trim(),
      timeline: timeline.trim(),
      phone: phone.trim() || null,
      company: company.trim() || null,
      payment_method: paymentMethod,
      price: price ?? 0,
      status: 'New',
      notes: '',
    };

    try {
      const { error } = await supabase
        .from('orders')
        .insert([newOrder]);

      if (error) {
        console.error('Order submission error:', error);

        toast.error('Order submission failed', {
          description: error.message,
        });

        return;
      }

      toast.success('Order submitted successfully!', {
        description: 'Your request has been received. I will contact you soon.',
      });

      resetForm();
    } catch (error) {
      console.error('Unexpected order submission error:', error);

      toast.error('Something went wrong', {
        description: 'Please try again in a moment.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    'mt-2 h-12 border-white/10 bg-white/[0.04] text-white placeholder:text-gray-500 focus-visible:ring-yellow-400';

  const labelClass = 'text-sm font-medium text-gray-300';

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08090c] px-4 py-12 text-white sm:px-6 sm:py-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[400px] w-[650px] -translate-x-1/2 rounded-full bg-yellow-400/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-blue-500/[0.04] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-yellow-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="mb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-yellow-400">
            <ClipboardList className="h-4 w-4" />
            LET'S WORK TOGETHER
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Place Your <span className="text-yellow-400">Order.</span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            Tell me about your project and what you want to achieve.
            I'll review your requirements and get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <section className="rounded-2xl border border-white/10 bg-[#111216] p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10">
                <ClipboardList className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Your Selection</h2>
                <p className="text-sm text-gray-500">
                  Choose the service you need
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label className={labelClass}>Service</Label>
                <Select value={service} onValueChange={handleServiceChange}>
                  <SelectTrigger className={fieldClass}>
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="graphic">Graphic Design</SelectItem>
                    <SelectItem value="social">
                      Social Media Management
                    </SelectItem>
                    <SelectItem value="custom">
                      Custom Development / Consultation
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className={labelClass}>Package</Label>
                <Select
                  value={packageType}
                  onValueChange={(value) =>
                    setPackageType(value as PackageType)
                  }
                  disabled={service === 'custom'}
                >
                  <SelectTrigger className={fieldClass}>
                    <SelectValue placeholder="Select a package" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">
                      {service === 'graphic' ? 'Essential' : 'Starter'}
                    </SelectItem>
                    <SelectItem value="standard">
                      {service === 'graphic' ? 'Brand Identity' : 'Growth'}
                    </SelectItem>
                    <SelectItem value="premium">
                      {service === 'graphic'
                        ? 'Complete Brand'
                        : 'Professional'}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-yellow-400/20 bg-yellow-400/[0.06] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  {isCustomQuote ? 'Estimated pricing' : 'Selected package price'}
                </p>
                <p className="mt-1 text-sm text-gray-300">
                  {serviceNames[service]} · {packageNames[packageType]}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-2xl font-bold text-yellow-400">
                  {formattedPrice}
                </p>
                <p className="text-xs text-gray-500">
                  {service === 'social'
                    ? 'Per month'
                    : service === 'graphic'
                      ? 'Per project'
                      : 'Confirmed after consultation'}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111216] p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Project Details</h2>
              <p className="mt-1 text-sm text-gray-500">
                Help me understand your vision.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <Label htmlFor="projectTitle" className={labelClass}>
                  Project Title
                </Label>
                <Input
                  id="projectTitle"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. My new business brand"
                  className={fieldClass}
                  required
                />
              </div>

              <div>
                <Label htmlFor="requirements" className={labelClass}>
                  Project Requirements
                </Label>
                <Textarea
                  id="requirements"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Describe your project, goals, preferred style and any important details..."
                  className="mt-2 min-h-36 resize-y border-white/10 bg-white/[0.04] text-white placeholder:text-gray-500 focus-visible:ring-yellow-400"
                  required
                />
              </div>

              <div>
                <Label htmlFor="timeline" className={labelClass}>
                  Expected Timeline
                </Label>
                <Input
                  id="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder="e.g. Within 2 weeks"
                  className={fieldClass}
                  required
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111216] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10">
                <User className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Your Information</h2>
                <p className="text-sm text-gray-500">
                  How can I contact you?
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="name" className={labelClass}>Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={fieldClass}
                  autoComplete="name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className={labelClass}>Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={fieldClass}
                  autoComplete="email"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className={labelClass}>Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+216 ..."
                  className={fieldClass}
                  autoComplete="tel"
                />
              </div>

              <div>
                <Label htmlFor="company" className={labelClass}>
                  Company / Business
                </Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your business name"
                  className={fieldClass}
                  autoComplete="organization"
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111216] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400/10">
                <CreditCard className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white">Payment Preference</h2>
                <p className="text-sm text-gray-500">
                  Select your preferred payment method
                </p>
              </div>
            </div>

            <div>
              <Label className={labelClass}>Payment Method</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger className={fieldClass}>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="card">Credit Card</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-gray-500">
              <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" />
              Submitting this form sends an order request. It does not charge
              your card or initiate a PayPal payment.
            </p>
          </section>

          <div className="rounded-2xl border border-white/10 bg-[#111216] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-400">Order total</p>
                <p className="mt-1 text-2xl font-bold text-white">
                  {formattedPrice}
                </p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-yellow-400" />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="group h-14 w-full rounded-xl bg-yellow-400 text-base font-bold text-black transition-all hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                'Submitting your order...'
              ) : (
                <>
                  Submit Order
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>

            <p className="mt-4 text-center text-xs leading-5 text-gray-500">
              Your project details will be submitted for review.
              Final scope and pricing for custom work will be confirmed
              before work begins.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default OrderForm;
