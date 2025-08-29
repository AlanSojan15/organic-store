import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Organic Store',
  description: 'Farm fresh organic products delivered directly to you',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className="bg-gray-50 text-gray-900 bg-cover bg-center min-h-screen relative"
        style={{ backgroundImage: "url('/farm3.png')" }}
      >
        <div className="fixed inset-0 bg-black bg-opacity-30 -z-10 pointer-events-none" />
      
        <nav className="bg-green-700 text-white px-4 md:px-8 py-3 md:py-4 flex items-center justify-between rounded-b-2xl shadow-lg border-b-4 border-green-300 relative z-40">
          <h1 className="font-extrabold text-2xl md:text-3xl tracking-wide hover:text-yellow-300 transition-colors duration-200 cursor-pointer drop-shadow-lg">
            <span className="inline-block bg-black bg-opacity-40 px-2 md:px-3 py-1 rounded-lg">Organic Store</span>
          </h1>

          <input type="checkbox" id="menu-toggle" className="peer hidden" />
          <label htmlFor="menu-toggle" className="md:hidden cursor-pointer p-2 rounded hover:bg-green-700 transition absolute right-4 top-4 z-20">
            <span className="block w-6 h-1 bg-yellow-300 mb-1 rounded"></span>
            <span className="block w-6 h-1 bg-yellow-300 mb-1 rounded"></span>
            <span className="block w-6 h-1 bg-yellow-300 rounded"></span>
          </label>

          <div className="flex-col md:flex-row flex md:flex space-y-4 md:space-y-0 md:space-x-8 absolute md:static top-16 left-0 w-full md:w-auto bg-green-700/80 md:bg-none px-4 py-4 md:p-0 rounded-b-2xl shadow-lg md:shadow-none border-b-4 border-green-300 md:border-none z-20 transition-all duration-300 peer-checked:flex hidden md:flex">
            {[
              { href: '/', label: 'Home' },
              { href: '/about', label: 'About' },
              { href: '/products', label: 'Products' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="relative px-3 py-2 font-semibold transition-colors duration-200 hover:text-yellow-300 focus:text-yellow-300 group block"
              >
                {label}
                <span className="absolute left-0 -bottom-1 w-full h-1 bg-yellow-300 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 rounded-full" />
              </Link>
            ))}
          </div>
        </nav>

        <section className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 px-4 md:px-6 py-8 md:py-12 bg-white bg-opacity-90 border border-green-300 rounded-xl shadow-lg mx-auto mt-8 max-w-5xl w-full z-10 backdrop-blur-sm">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-extrabold text-green-700 mb-4">Farm Fresh, Delivered</h2>
            <p className="text-base md:text-lg text-gray-700 mb-6">
              Experience the best organic fruits, vegetables, and spices straight from our farms to your doorstep.
            </p>
            <Link href="/products">
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-full shadow transition-colors duration-200">
                Shop Now
              </button>
            </Link>
          </div>
        </section>

        <main className="p-6 z-10 relative">{children}</main>
      </body>
    </html>
  )
}
