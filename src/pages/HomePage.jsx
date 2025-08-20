import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Zap, Target, Palette, ArrowRight, Check } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const HomePage = () => {
  const { user } = useUser()

  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Generation',
      description: 'Create social posts, blog content, and ad copy with advanced AI that understands your brand voice.'
    },
    {
      icon: Target,
      title: 'Audience Targeting',
      description: 'Tailor content to specific demographics and psychographics for maximum engagement.'
    },
    {
      icon: Palette,
      title: 'Template Library',
      description: 'Access curated templates and design assets for professional-looking content.'
    }
  ]

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for getting started',
      features: [
        '5 content packs per month',
        'Basic templates',
        'Community support'
      ],
      cta: 'Get Started Free',
      current: user?.subscriptionTier === 'free'
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/month',
      description: 'For growing businesses',
      features: [
        'Unlimited content packs',
        'Premium templates',
        'Advanced audience targeting',
        'Priority support',
        'Custom brand voice'
      ],
      cta: 'Upgrade to Pro',
      popular: true,
      current: user?.subscriptionTier === 'pro'
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: '/month',
      description: 'For large organizations',
      features: [
        'Everything in Pro',
        'Custom templates',
        'API access',
        'Dedicated support',
        'Team collaboration'
      ],
      cta: 'Contact Sales',
      current: user?.subscriptionTier === 'enterprise'
    }
  ]

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl font-bold leading-tight">
              Generate Brand-Aligned
              <span className="text-primary"> Content Packs</span>
              <br />
              Instantly
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Empower your digital marketing with AI-powered content generation. 
              Create customized content packs tailored to your brand voice and audience 
              in minutes, not hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={user ? "/create" : "/dashboard"}
                className="btn btn-primary text-lg px-8 py-3 inline-flex items-center justify-center"
              >
                {user ? "Create Content Now" : "Start Creating"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/templates"
                className="btn btn-outline text-lg px-8 py-3 inline-flex items-center justify-center"
              >
                Browse Templates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-4">
              Everything you need to create amazing content
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform combines AI technology with marketing expertise to deliver 
              content that converts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-4">
              How ContentSpark Works
            </h2>
            <p className="text-xl text-gray-600">
              From idea to content pack in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold">Define Your Brand</h3>
              <p className="text-gray-600">
                Set up your brand voice, target audience, and content preferences.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold">Generate Content</h3>
              <p className="text-gray-600">
                Enter your content request and let AI create tailored content packs.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold">Deploy & Engage</h3>
              <p className="text-gray-600">
                Download, customize, and publish your content across all channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600">
              Start free and scale as you grow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`card relative ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-semibold">{plan.name}</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-gray-600">{plan.period}</span>
                    </div>
                    <p className="text-gray-600">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={plan.current ? "/dashboard" : "/billing"}
                    className={`btn w-full ${
                      plan.popular ? 'btn-primary' : 'btn-outline'
                    }`}
                  >
                    {plan.current ? 'Current Plan' : plan.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl font-semibold">
            Ready to Transform Your Content Strategy?
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join thousands of marketers who are already creating better content 
            faster with ContentSpark.
          </p>
          <Link
            to={user ? "/create" : "/dashboard"}
            className="btn bg-white text-primary hover:bg-gray-50 text-lg px-8 py-3 inline-flex items-center"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage