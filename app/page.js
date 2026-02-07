'use client'
import { Phone, MapPin, Clock, Star, Heart, Scissors, ShoppingBag, MessageCircle } from 'lucide-react'

export default function Home() {
  const whatsappLink = "https://wa.me/919672502244?text=Hi!%20I%20found%20you%20on%20your%20website.%20I'm%20interested%20in%20your%20pet%20products."

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-900 via-orange-800 to-yellow-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/80 to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-12 h-12 text-orange-400" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            The Dogfather
          </h1>
          <p className="text-xl md:text-2xl text-orange-200 mb-6">
            Where Every Pet is Family
          </p>
          
          <div className="flex items-center justify-center gap-2 text-yellow-400 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-6 h-6 ${i < 4 ? 'fill-current' : ''}`} />
            ))}
            <span className="text-white ml-2">4.4 • 953 Reviews</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
               className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105">
              <MessageCircle className="w-6 h-6" />
              WhatsApp Us
            </a>
            <a href="tel:+919672502244"
               className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105">
              <Phone className="w-6 h-6" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-4">Our Services</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Everything your furry friend needs under one roof
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: 'Quality Pets', desc: 'Healthy puppies, kittens & exotic pets from trusted breeders' },
              { icon: Scissors, title: 'Grooming', desc: 'Professional grooming services to keep your pet looking great' },
              { icon: ShoppingBag, title: 'Pet Supplies', desc: 'Premium food, toys, accessories & healthcare products' },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl text-center hover:shadow-xl transition-shadow">
                <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-amber-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Trusted by Pet Lovers</h2>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { num: '953+', label: 'Happy Customers' },
              { num: '4.4★', label: 'Google Rating' },
              { num: '1000+', label: 'Pets Sold' },
              { num: '5+', label: 'Years in Jaipur' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-bold text-orange-400 mb-2">{stat.num}</div>
                <div className="text-amber-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-12">Visit Our Store</h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Address</h3>
                  <p className="text-gray-600">147 B, Acharya Kshemchandra Sharma Marg, near Panchwati Circle, Raja Park, Jaipur</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 mb-6">
                <Phone className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Phone</h3>
                  <a href="tel:+919672502244" className="text-orange-600 hover:underline">+91 96725 02244</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Hours</h3>
                  <p className="text-gray-600">Mon - Sun: 10:00 AM - 9:00 PM</p>
                </div>
              </div>

              <a href="https://www.google.com/maps/place/?q=place_id:ChIJY3JFS-u2bTkRSWkvTYXvoDU" target="_blank" rel="noopener noreferrer"
                 className="mt-8 block w-full bg-orange-600 hover:bg-orange-700 text-white text-center py-3 rounded-lg font-semibold transition-colors">
                Get Directions
              </a>
            </div>
            
            <div className="h-80 rounded-2xl overflow-hidden shadow-lg bg-orange-100 flex items-center justify-center">
              <div className="text-center p-8">
                <Heart className="w-16 h-16 text-orange-400 mx-auto mb-4" />
                <p className="text-orange-800 font-semibold">Raja Park, Jaipur</p>
                <p className="text-orange-600">Near Panchwati Circle</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Your Perfect Pet Today!
          </h2>
          <p className="text-orange-100 mb-8 text-lg">
            Visit us or send a message. We'd love to help you find your new best friend.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-colors">
            <MessageCircle className="w-6 h-6" />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-orange-400" />
            <span className="text-xl font-bold">The Dogfather</span>
          </div>
          <p className="text-amber-300 mb-4">Jaipur's Favorite Pet Store</p>
          <p className="text-amber-400 text-sm">© 2024 The Dogfather. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
