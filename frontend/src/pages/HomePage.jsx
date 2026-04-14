import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const HomePage = () => {
  return (
    <div className="bg-background-primary text-white">
      {/* Hero section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 animated-bg opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-background-primary/95 to-background-primary opacity-90"></div>

        <div className="relative container mx-auto px-4 py-32 sm:px-6 sm:py-40 lg:px-8">
          <div className="max-w-4xl">
            <div className="text-center">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Find Your Dream{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Job</span> Today
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                Connect with top employers and discover opportunities that match your skills and aspirations through our AI-powered job portal.
              </p>
              
              {/* Demo Credentials */}
              <div className="glass-effect rounded-xl p-6 mb-8 max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold text-white mb-4">🔑 Demo Login Credentials</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-background-primary/50 rounded-lg p-4">
                    <p className="text-primary-400 font-medium mb-2">Job Seeker:</p>
                    <p className="text-gray-300">Email: candidate@demo.com</p>
                    <p className="text-gray-300">Password: demo123</p>
                  </div>
                  <div className="bg-background-primary/50 rounded-lg p-4">
                    <p className="text-accent-400 font-medium mb-2">Employer:</p>
                    <p className="text-gray-300">Email: hiring@techcorp.com</p>
                    <p className="text-gray-300">Password: password123</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                <Link
                  to="/register"
                  className="btn-gradient px-8 py-4 rounded-xl text-white font-semibold text-center transition-all"
                >
                  Get Started Now
                </Link>
                <Link
                  to="/login"
                  className="px-8 py-4 rounded-xl bg-transparent border-2 border-white/30 hover:bg-white/10 text-white font-semibold text-center transition-all"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Why Choose Our Job Portal?</h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto mt-4 mb-6"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Our job portal makes finding the perfect job or candidate simple, fast, and effective with smart matching technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card group">
              <div className="text-primary-400 text-4xl mb-6 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon="search" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">
                Smart Job Search
              </h3>
              <p className="text-gray-300 mb-4 flex-grow">
                Advanced search filters help you find the perfect job based on skills, location, experience level, and company preferences.
              </p>
              <Link
                to="/register"
                className="text-primary-400 hover:text-primary-300 inline-flex items-center group-hover:translate-x-2 transition-all"
              >
                Learn more
                <FontAwesomeIcon icon="arrow-right" className="ml-2 text-xs" />
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="card group">
              <div className="text-accent-400 text-4xl mb-6 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon="robot" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">AI-Powered Matching</h3>
              <p className="text-gray-300 mb-4 flex-grow">
                Our intelligent algorithm matches your profile with the most suitable job opportunities, increasing your chances of success.
              </p>
              <Link
                to="/register"
                className="text-accent-400 hover:text-accent-300 inline-flex items-center group-hover:translate-x-2 transition-all"
              >
                Learn more
                <FontAwesomeIcon icon="arrow-right" className="ml-2 text-xs" />
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="card group">
              <div className="text-success-400 text-4xl mb-6 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon="bolt" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">
                Easy Applications
              </h3>
              <p className="text-gray-300 mb-4 flex-grow">
                Apply to multiple jobs with a single click and track all your applications in one place with real-time status updates.
              </p>
              <Link
                to="/register"
                className="text-success-400 hover:text-success-300 inline-flex items-center group-hover:translate-x-2 transition-all"
              >
                Learn more
                <FontAwesomeIcon icon="arrow-right" className="ml-2 text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-background-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">How It Works</h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto mt-4 mb-6"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Our platform makes it easy for both employers and job seekers to
              find their perfect match.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left side - Process steps */}
            <div className="space-y-12">
              {/* Step 1 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary-700 text-primary-100">
                  1
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-white">
                    Create Your Profile
                  </h3>
                  <p className="mt-1 text-gray-300">
                    Sign up and build your professional profile with skills, experience, and resume.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary-700 text-primary-100">
                  2
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-white">
                    Search & Apply for Jobs
                  </h3>
                  <p className="mt-1 text-gray-300">
                    Browse thousands of job listings and apply with your profile or resume in seconds.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary-700 text-primary-100">
                  3
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-white">
                    Get Matched Instantly
                  </h3>
                  <p className="mt-1 text-gray-300">
                    Our AI matches you with relevant jobs and notifies you of perfect opportunities.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary-700 text-primary-100">
                  4
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-white">
                    Land Your Dream Job
                  </h3>
                  <p className="mt-1 text-gray-300">
                    Connect with employers, interview, and get hired at your ideal company.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Image */}
            <div className="relative rounded-xl overflow-hidden h-96 shadow-custom-dark">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-900 to-background-primary opacity-75"></div>
              <img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Hiring process"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-background-secondary/80 backdrop-blur-sm p-6 rounded-lg shadow-lg text-center max-w-xs">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Your Next Career Move
                  </h3>
                  <p className="text-gray-300">
                    Join thousands who found their dream jobs through our intelligent job portal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">
              Success Stories
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto mt-4 mb-6"></div>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              See how job seekers like you found their perfect jobs through our portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="card hover:-translate-y-2 duration-300">
              <div className="flex items-center mb-4">
                <div className="text-primary-500 text-xl">
                  <FontAwesomeIcon icon="quote-left" />
                </div>
              </div>
              <p className="text-gray-300 mb-6">
                "This job portal helped me find my dream job in just 2 weeks! The AI matching was spot-on and the application process was so smooth."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-primary-700 flex items-center justify-center">
                  <FontAwesomeIcon icon="user" className="text-white" />
                </div>
                <div className="ml-3">
                  <p className="text-white font-medium">Sarah Johnson</p>
                  <p className="text-sm text-gray-400">Marketing Manager</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="card hover:-translate-y-2 duration-300">
              <div className="flex items-center mb-4">
                <div className="text-primary-500 text-xl">
                  <FontAwesomeIcon icon="quote-left" />
                </div>
              </div>
              <p className="text-gray-300 mb-6">
                "I applied to 15 companies through this portal and got 8 interview calls. The resume builder helped me create a professional profile that stood out!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-primary-700 flex items-center justify-center">
                  <FontAwesomeIcon icon="user" className="text-white" />
                </div>
                <div className="ml-3">
                  <p className="text-white font-medium">Michael Chen</p>
                  <p className="text-sm text-gray-400">Full Stack Developer</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="card hover:-translate-y-2 duration-300">
              <div className="flex items-center mb-4">
                <div className="text-primary-500 text-xl">
                  <FontAwesomeIcon icon="quote-left" />
                </div>
              </div>
              <p className="text-gray-300 mb-6">
                "As a recent graduate, I was worried about finding my first job. This portal's entry-level job filters and company insights made all the difference!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-primary-700 flex items-center justify-center">
                  <FontAwesomeIcon icon="user" className="text-white" />
                </div>
                <div className="ml-3">
                  <p className="text-white font-medium">Elena Rodriguez</p>
                  <p className="text-sm text-gray-400">Junior UX Designer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-background-primary to-background-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Find Your Dream Job?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers who have found their perfect career match through our intelligent job portal.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/register"
              className="px-8 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium transition-colors"
            >
              Start Your Job Search
            </Link>
            <a
              href="#"
              className="px-8 py-3 rounded-lg bg-transparent border border-white hover:bg-white/10 text-white font-medium transition-colors"
            >
              Browse Jobs
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
