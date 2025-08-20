import React, { useState } from 'react'
import { Check, CreditCard, Clock, Star } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const BillingPage = () => {
  const { user, updateUser } = useUser()
  const [selectedPlan, setSelectedPlan] = useState(user?.subscriptionTier || 'free')

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      period: 'month',
      description: 'Perfect for getting started',
      features: [
        '5 content packs per month',
        'Basic templates',
        'Community support',
        'Standard AI models'
      ],
      limitations: [
        'Limited to 5 generations',
        'Basic templates only',
        'Community support only'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 29,
      period: 'month',
      description: 'For growing businesses',
      popular: true,
      features: [
        'Unlimited content packs',
        'Premium templates',
        'Advanced audience targeting',
        'Priority support',
        'Custom brand voice',
        'Advanced AI models',
        'Content analytics',
        'Export to multiple formats'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99,
      period: 'month',
      description: 'For large organizations',
      features: [
        'Everything in Pro',
        'Custom templates',
        'API access',
        'Dedicated support',
        'Team collaboration',
        'White-label options',
        'Advanced integrations',
        'Custom AI training'
      ]
    }
  ]

  const handlePlanSelection = (planId) => {
    setSelectedPlan(planId)
  }

  const handleUpgrade = () => {
    // In a real app, this would integrate with Stripe
    updateUser({ subscriptionTier: selectedPlan })
    alert(`Successfully ${selectedPlan === 'free' ? 'downgraded to' : 'upgraded to'} ${selectedPlan} plan!`)
  }

  const currentPlan = plans.find(p => p.id === user?.subscriptionTier)

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-semibold">Billing & Subscription</h1>
        <p className="text-xl text-gray-600">
          Choose the plan that works best for your content needs
        </p>
      </div>

      {/* Current Plan Status */}
      {user && (
        <div className="card bg-primary/5 border border-primary/20">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Star className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Current Plan: {currentPlan?.name}</h3>
              <p className="text-gray-600">
                {currentPlan?.price === 0 
                  ? 'Free plan with basic features'
                  : `$${currentPlan?.price}/${currentPlan?.period} - Premium features included`
                }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Plan Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`card relative cursor-pointer transition-all ${
              selectedPlan === plan.id
                ? 'ring-2 ring-primary shadow-lg'
                : 'hover:shadow-lg'
            } ${plan.popular ? 'border-primary' : ''}`}
            onClick={() => handlePlanSelection(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}

            {user?.subscriptionTier === plan.id && (
              <div className="absolute -top-3 right-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Current Plan
                </span>
              </div>
            )}

            <div className="space-y-6">
              {/* Plan Header */}
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <div className="space-y-1">
                  <div className="flex items-center justify-center">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Limitations (for free plan) */}
              {plan.limitations && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Limitations:</h4>
                  <ul className="space-y-2">
                    {plan.limitations.map((limitation, index) => (
                      <li key={index} className="flex items-start">
                        <Clock className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Selection Indicator */}
              <div className="flex items-center justify-center">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  selectedPlan === plan.id
                    ? 'bg-primary border-primary'
                    : 'border-gray-300'
                }`}>
                  {selectedPlan === plan.id && (
                    <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      {user && (
        <div className="text-center space-y-4">
          {selectedPlan !== user.subscriptionTier && (
            <button
              onClick={handleUpgrade}
              className="btn btn-primary text-lg px-8 py-3 inline-flex items-center"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              {selectedPlan === 'free' ? 'Downgrade to Free' : `Upgrade to ${plans.find(p => p.id === selectedPlan)?.name}`}
            </button>
          )}
          
          <p className="text-sm text-gray-600">
            {selectedPlan === 'free' 
              ? 'No payment required for the free plan'
              : 'Secure payment powered by Stripe. Cancel anytime.'
            }
          </p>
        </div>
      )}

      {/* FAQ Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-center">Frequently Asked Questions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold mb-2">Can I change my plan anytime?</h3>
            <p className="text-gray-600 text-sm">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
            </p>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-2">What happens to my content if I downgrade?</h3>
            <p className="text-gray-600 text-sm">
              All previously generated content remains accessible. You'll just have limits on new generation.
            </p>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
            <p className="text-gray-600 text-sm">
              We offer a 30-day money-back guarantee for all paid plans. No questions asked.
            </p>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-2">Is there a team plan?</h3>
            <p className="text-gray-600 text-sm">
              Enterprise plans include team collaboration features. Contact us for custom team pricing.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Need Help Choosing?</h3>
        <p className="text-gray-600 mb-4">
          Our team is here to help you find the perfect plan for your needs.
        </p>
        <a
          href="mailto:support@contentspark.com"
          className="btn btn-outline"
        >
          Contact Support
        </a>
      </div>
    </div>
  )
}

export default BillingPage