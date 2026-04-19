import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="ml-3 text-xl font-bold">EduPro</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Empowering educators worldwide to share their knowledge and build successful online teaching businesses.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'Facebook', 'LinkedIn', 'Instagram'].map(social => (
                <button key={social} className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors duration-200">
                  <span className="text-sm font-semibold">{social.charAt(0)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400">
              {['Create Course', 'Pricing', 'Features', 'Success Stories', 'Affiliate Program'].map(link => (
                <li key={link}>
                  <button className="hover:text-white transition-colors duration-200">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              {['Help Center', 'Contact Us', 'Community', 'System Status', 'Documentation'].map(link => (
                <li key={link}>
                  <button className="hover:text-white transition-colors duration-200">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 EduPro. All rights reserved. Premium online course platform.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <button key={link} className="text-gray-400 text-sm hover:text-white transition-colors duration-200">
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer