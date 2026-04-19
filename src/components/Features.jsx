import React from 'react'

const Features = () => {
  const features = [
    {
      icon: '🎥',
      title: 'Premium Video Hosting',
      description: '4K video streaming with adaptive bitrate. Unlimited storage with global CDN.',
      stats: 'Zero buffering, 99.9% uptime'
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description: 'Track student progress, engagement metrics, and revenue analytics in real-time.',
      stats: '50+ metrics tracked'
    },
    {
      icon: '📝',
      title: 'Interactive Quizzes',
      description: 'Create auto-graded assessments with multiple question types and instant feedback.',
      stats: '10+ question types'
    },
    {
      icon: '🏆',
      title: 'Automated Certificates',
      description: 'Professional certificates with custom branding upon course completion.',
      stats: '100% customizable'
    },
    {
      icon: '💳',
      title: 'Payment Integration',
      description: 'Secure payments with 100+ currencies, subscriptions, and installment plans.',
      stats: '0% transaction fees'
    },
    {
      icon: '📱',
      title: 'Mobile First',
      description: 'Fully responsive design that works perfectly on all devices and screen sizes.',
      stats: '100% mobile optimized'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Succeed
            </span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful tools designed specifically for educators to create, market, and sell online courses.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 hover:border-blue-300 group"
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-200">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                {feature.stats}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Start Your Teaching Journey?
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of educators earning $20,000+ per course with our premium platform.
            </p>
            <button className="bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transform transition-all duration-200">
              Get Started Free - No Credit Card
            </button>
            <p className="mt-4 text-sm opacity-80">
              14-day free trial • No setup fees • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features