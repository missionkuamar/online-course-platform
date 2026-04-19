import React, { useState } from 'react'

const Monetization = () => {
  const [pricingModel, setPricingModel] = useState('revenueShare')

  const pricingOptions = [
    {
      id: 'revenueShare',
      title: 'Revenue Share',
      commission: '15%',
      description: 'Pay only when you earn. Perfect for getting started.',
      features: ['0% upfront costs', 'Global payment processing', 'Automatic tax handling', 'Fraud protection'],
      bestFor: 'New creators'
    },
    {
      id: 'monthly',
      title: 'Monthly Pro',
      price: '$99/month',
      description: 'Unlimited everything. Keep 100% of your revenue.',
      features: ['0% commission', 'Advanced analytics', 'Custom certificates', 'Priority support', 'White labeling'],
      bestFor: 'Established educators'
    },
    {
      id: 'enterprise',
      title: 'Enterprise',
      price: 'Custom',
      description: 'For institutions and large teams with custom needs.',
      features: ['Dedicated account manager', 'API access', 'SSO integration', 'Custom contracts', 'Volume discounts'],
      bestFor: 'Universities & Teams'
    }
  ]

  const successStories = [
    {
      name: 'Dr. Sarah Chen',
      course: 'Data Science Mastery',
      revenue: '$42,800',
      students: '2,154',
      avatar: '👩‍🏫'
    },
    {
      name: 'Mike Rodriguez',
      course: 'Digital Marketing Pro',
      revenue: '$28,450',
      students: '1,867',
      avatar: '👨‍💼'
    },
    {
      name: 'Emily Thompson',
      course: 'UX Design Fundamentals',
      revenue: '$35,200',
      students: '2,943',
      avatar: '👩‍🎨'
    }
  ]

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">
            Maximize Your{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Earnings
            </span>
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect pricing model for your teaching business. 
            Our top educators earn over $20,000 per course.
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-2xl p-2 flex">
            {pricingOptions.map(option => (
              <button
                key={option.id}
                onClick={() => setPricingModel(option.id)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                  pricingModel === option.id
                    ? 'bg-white text-purple-600 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {option.title}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingOptions.map(option => (
            <div 
              key={option.id}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                pricingModel === option.id
                  ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white transform scale-105 shadow-2xl'
                  : 'bg-white text-gray-900 shadow-lg border border-gray-200'
              }`}
            >
              {option.bestFor && (
                <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold ${
                  pricingModel === option.id
                    ? 'bg-yellow-400 text-yellow-900'
                    : 'bg-purple-100 text-purple-700'
                }`}>
                  Best for {option.bestFor}
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{option.title}</h3>
              <div className="text-3xl font-bold mb-4">
                {option.commission || option.price}
              </div>
              <p className={`mb-6 ${
                pricingModel === option.id ? 'text-purple-100' : 'text-gray-600'
              }`}>
                {option.description}
              </p>

              <ul className="space-y-3 mb-8">
                {option.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <span className="mr-3">✅</span>
                    <span className={pricingModel === option.id ? 'text-white' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 ${
                pricingModel === option.id
                  ? 'bg-white text-purple-600 hover:bg-gray-100'
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Success Stories from Our Educators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">{story.avatar}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{story.name}</h4>
                <p className="text-gray-600 mb-4">{story.course}</p>
                <div className="space-y-2">
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-sm text-gray-600">Course Revenue</div>
                    <div className="text-lg font-bold text-green-600">{story.revenue}</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-sm text-gray-600">Students</div>
                    <div className="text-lg font-bold text-blue-600">{story.students}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Start Earning Today
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join our community of successful educators and turn your knowledge into a thriving business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg shadow-2xl hover:scale-105 transform transition-all duration-200">
                Create Your First Course
              </button>
              <button className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-200">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Monetization