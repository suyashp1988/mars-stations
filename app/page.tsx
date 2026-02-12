import { Rocket, Users, Wifi, Coffee, Clock, Zap, MapPin, Mail, Phone, Building2, Monitor, Armchair } from 'lucide-react'

export default function Home() {
  return (
    <main className="relative z-10">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-space-900/80 backdrop-blur-md border-b border-mars-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Rocket className="w-8 h-8 text-mars-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-mars-400 to-mars-600 bg-clip-text text-transparent">
                Mars Stations
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#spaces" className="text-gray-300 hover:text-mars-400 transition-colors">Spaces</a>
              <a href="#amenities" className="text-gray-300 hover:text-mars-400 transition-colors">Amenities</a>
              <a href="#contact" className="text-gray-300 hover:text-mars-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Mars Planet Visual */}
          <div className="relative w-32 h-32 mx-auto mb-8 animate-float">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-mars-400 via-mars-600 to-mars-800 mars-glow"></div>
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-mars-300 via-mars-500 to-mars-700 opacity-80"></div>
            <div className="absolute top-4 left-6 w-4 h-4 rounded-full bg-mars-800/50"></div>
            <div className="absolute top-12 right-8 w-6 h-6 rounded-full bg-mars-800/40"></div>
            <div className="absolute bottom-8 left-10 w-3 h-3 rounded-full bg-mars-800/30"></div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-mars-200 to-mars-400 bg-clip-text text-transparent">
              Your Workspace
            </span>
            <br />
            <span className="bg-gradient-to-r from-mars-400 to-mars-600 bg-clip-text text-transparent">
              On Mars
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
            The next frontier of coworking. Reserve your spot in the most innovative workspace designed for dreamers and builders.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#spaces" 
              className="px-8 py-4 bg-gradient-to-r from-mars-500 to-mars-600 rounded-full font-semibold text-white hover:from-mars-400 hover:to-mars-500 transition-all shadow-lg shadow-mars-500/30 hover:shadow-mars-500/50"
            >
              Explore Spaces
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-mars-500/50 rounded-full font-semibold text-mars-400 hover:bg-mars-500/10 transition-all"
            >
              Get Notified
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto">
            <div>
              <div className="text-3xl font-bold text-mars-400">24/7</div>
              <div className="text-gray-500 text-sm">Access</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-mars-400">∞</div>
              <div className="text-gray-500 text-sm">Possibilities</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-mars-400">1</div>
              <div className="text-gray-500 text-sm">Community</div>
            </div>
          </div>
        </div>
      </section>

      {/* Spaces Section - Coming Soon */}
      <section id="spaces" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-mars-500/20 rounded-full text-mars-400 text-sm font-medium mb-4">
              Coming Soon
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Choose Your Station
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From hot desks for nomads to private offices for teams, find the perfect space for your mission.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Hot Desks */}
            <div className="group relative bg-space-800/50 backdrop-blur-sm rounded-2xl border border-mars-500/20 p-8 hover:border-mars-500/50 transition-all hover:transform hover:scale-105">
              <div className="absolute top-4 right-4 px-3 py-1 bg-mars-500/20 rounded-full text-mars-400 text-xs">
                Coming Soon
              </div>
              <div className="w-16 h-16 bg-mars-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-mars-500/30 transition-colors">
                <Armchair className="w-8 h-8 text-mars-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Hot Desks</h3>
              <p className="text-gray-400 mb-6">
                Flexible seating for the modern space traveler. Drop in anytime, anywhere.
              </p>
              <div className="space-y-2 text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4" /> High-speed WiFi
                </div>
                <div className="flex items-center gap-2">
                  <Coffee className="w-4 h-4" /> Complimentary drinks
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Hourly & daily rates
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-mars-500/20">
                <span className="text-mars-400 font-semibold">Pricing TBA</span>
              </div>
            </div>

            {/* Meeting Rooms */}
            <div className="group relative bg-space-800/50 backdrop-blur-sm rounded-2xl border border-mars-500/20 p-8 hover:border-mars-500/50 transition-all hover:transform hover:scale-105">
              <div className="absolute top-4 right-4 px-3 py-1 bg-mars-500/20 rounded-full text-mars-400 text-xs">
                Coming Soon
              </div>
              <div className="w-16 h-16 bg-mars-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-mars-500/30 transition-colors">
                <Monitor className="w-8 h-8 text-mars-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Meeting Rooms</h3>
              <p className="text-gray-400 mb-6">
                Private spaces for collaboration, presentations, and mission briefings.
              </p>
              <div className="space-y-2 text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4" /> 4K displays
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> 4-12 person capacity
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Video conferencing
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-mars-500/20">
                <span className="text-mars-400 font-semibold">Pricing TBA</span>
              </div>
            </div>

            {/* Private Offices */}
            <div className="group relative bg-space-800/50 backdrop-blur-sm rounded-2xl border border-mars-500/20 p-8 hover:border-mars-500/50 transition-all hover:transform hover:scale-105">
              <div className="absolute top-4 right-4 px-3 py-1 bg-mars-500/20 rounded-full text-mars-400 text-xs">
                Coming Soon
              </div>
              <div className="w-16 h-16 bg-mars-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-mars-500/30 transition-colors">
                <Building2 className="w-8 h-8 text-mars-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Private Offices</h3>
              <p className="text-gray-400 mb-6">
                Dedicated command centers for teams ready to conquer new frontiers.
              </p>
              <div className="space-y-2 text-gray-500 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> 2-20 person teams
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> 24/7 access
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Dedicated address
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-mars-500/20">
                <span className="text-mars-400 font-semibold">Pricing TBA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 px-4 bg-space-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Mission-Ready Amenities
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to launch your next big idea
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Wifi, label: 'Gigabit WiFi', desc: 'Lightning-fast connection' },
              { icon: Coffee, label: 'Free Coffee', desc: 'Premium blends, always fresh' },
              { icon: Clock, label: '24/7 Access', desc: 'Work on your schedule' },
              { icon: Users, label: 'Community', desc: 'Network with innovators' },
              { icon: Monitor, label: 'Tech Ready', desc: 'Monitors & accessories' },
              { icon: Zap, label: 'Power Stations', desc: 'Charge all devices' },
              { icon: MapPin, label: 'Prime Location', desc: 'Easy to reach' },
              { icon: Building2, label: 'Mail Handling', desc: 'Business address' },
            ].map((amenity, index) => (
              <div 
                key={index}
                className="bg-space-800/50 backdrop-blur-sm rounded-xl border border-mars-500/10 p-6 text-center hover:border-mars-500/30 transition-colors"
              >
                <amenity.icon className="w-8 h-8 text-mars-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-1">{amenity.label}</h3>
                <p className="text-gray-500 text-sm">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Greyed Out */}
      <section id="contact" className="py-24 px-4 section-disabled">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-gray-500/20 rounded-full text-gray-400 text-sm font-medium mb-4">
              Contact Form Coming Soon
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Reserve Your Spot
            </h2>
            <p className="text-gray-400 text-lg">
              Be the first to know when we launch. Leave your details below.
            </p>
          </div>

          <div className="bg-space-800/50 backdrop-blur-sm rounded-2xl border border-gray-500/20 p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Full Name</label>
                <input 
                  type="text" 
                  disabled
                  className="w-full bg-space-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Email</label>
                <input 
                  type="email" 
                  disabled
                  className="w-full bg-space-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Phone</label>
                <input 
                  type="tel" 
                  disabled
                  className="w-full bg-space-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Interest</label>
                <select 
                  disabled
                  className="w-full bg-space-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-500"
                >
                  <option>Hot Desk</option>
                  <option>Meeting Room</option>
                  <option>Private Office</option>
                  <option>Just Curious</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-400 text-sm mb-2">Message (Optional)</label>
                <textarea 
                  disabled
                  rows={4}
                  className="w-full bg-space-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 resize-none"
                  placeholder="Tell us about your workspace needs..."
                />
              </div>
            </div>
            <button 
              disabled
              className="w-full mt-6 px-8 py-4 bg-gray-600 rounded-full font-semibold text-gray-400 cursor-not-allowed"
            >
              Submit Interest - Coming Soon
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-mars-500/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Rocket className="w-6 h-6 text-mars-500" />
              <span className="text-lg font-bold text-white">Mars Stations</span>
            </div>
            
            <p className="text-gray-500 text-sm">
              © 2026 Mars Stations. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-gray-400">
              <a href="#" className="hover:text-mars-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-mars-400 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-mars-400 transition-colors">
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
