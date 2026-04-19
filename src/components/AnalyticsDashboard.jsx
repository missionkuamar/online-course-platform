import React from 'react'

const AnalyticsDashboard = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$18,450',
      change: '+12.5%',
      trend: 'up',
      icon: '💰'
    },
    {
      title: 'Students Enrolled',
      value: '1,247',
      change: '+8.2%',
      trend: 'up',
      icon: '👥'
    },
    {
      title: 'Completion Rate',
      value: '87%',
      change: '+3.1%',
      trend: 'up',
      icon: '🎯'
    },
    {
      title: 'Avg. Rating',
      value: '4.9/5.0',
      change: '+0.2',
      trend: 'up',
      icon: '⭐'
    }
  ]

  const recentEnrollments = [
    { name: 'Alex Johnson', course: 'React Advanced', date: '2 hours ago', amount: '$149' },
    { name: 'Maria Garcia', course: 'Web Design Pro', date: '5 hours ago', amount: '$99' },
    { name: 'David Smith', course: 'JavaScript Mastery', date: '1 day ago', amount: '$199' },
    { name: 'Sarah Wilson', course: 'UX Design', date: '2 days ago', amount: '$129' }
  ]

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="mt-2 text-gray-600">Track your course performance and student engagement</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className="text-3xl">{stat.icon}</div>
              </div>
              <div className={`mt-2 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change} from last month
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue Overview</h3>
            <div className="h-80 bg-gradient-to-b from-blue-50 to-purple-50 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">📈</div>
                <p className="text-gray-600">Interactive revenue chart visualization</p>
                <p className="text-sm text-gray-500 mt-2">Showing monthly growth trends</p>
              </div>
            </div>
          </div>

          {/* Recent Enrollments */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Enrollments</h3>
            <div className="space-y-4">
              {recentEnrollments.map((enrollment, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {enrollment.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{enrollment.name}</p>
                      <p className="text-sm text-gray-500">{enrollment.course}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{enrollment.amount}</p>
                    <p className="text-sm text-gray-500">{enrollment.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Progress */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Student Progress</h3>
          <div className="space-y-4">
            {[
              { name: 'Complete React Course', progress: 87, students: 1247 },
              { name: 'Advanced JavaScript', progress: 72, students: 892 },
              { name: 'Web Design Fundamentals', progress: 95, students: 1567 }
            ].map((course, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{course.name}</span>
                  <span className="text-gray-600">{course.progress}% complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500">
                  {course.students.toLocaleString()} students enrolled
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AnalyticsDashboard