import { useState } from 'react'
import styles from './Pricing.module.css'
import { usePageContext } from '../../context/PageContext'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    period: '/month',
    features: [
      '5 websites',
      '10GB storage',
      'Basic analytics',
      'Email support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$99',
    period: '/month',
    popular: true,
    features: [
      'Unlimited websites',
      '100GB storage',
      'Advanced analytics',
      'Priority support',
      'Custom domains',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Everything in Professional',
      'Dedicated support',
      'SLA guarantee',
      'Custom integrations',
      'Training & onboarding',
    ],
  },
]

export default function Pricing() {
  const { formData } = usePageContext()
  void formData

  const [selectedPlan, setSelectedPlan] = useState<string>('professional')
  void selectedPlan

  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Simple, transparent pricing</h2>
        <p className={styles.sectionSubtitle}>Choose the plan that fits your needs</p>
        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && <div className={styles.badge}>Most Popular</div>}
              <h3 className={styles.planName}>{plan.name}</h3>
              <div className={styles.priceContainer}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>
              <ul className={styles.features}>
                {plan.features.map((feature, index) => (
                  <li key={index} className={styles.feature}>
                    ✓ {feature}
                  </li>
                ))}
              </ul>
              <button className={styles.ctaButton}>
                {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
