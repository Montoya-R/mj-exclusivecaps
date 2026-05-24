// Next.js + TailwindCSS + Framer Motion Ecommerce Landing Page
// Inspired by modern streetwear stores like 29Club

import { motion } from 'framer-motion';

export default function MJExclusiveCaps() {
  const products = [
    {
      name: "Urban Black Fitted",
      price: "$129.900",
      image:
        "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Olive Street Snapback",
      price: "$119.900",
      image:
        "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Classic Bronx Edition",
      price: "$139.900",
      image:
        "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen font-sans">
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-widest">
            MJ_EXCLUSIVECAPS
          </h1>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wider text-gray-300">
            <a href="#home" className="hover:text-[#C75B12] transition">
              Inicio
            </a>
            <a href="#shop" className="hover:text-[#C75B12] transition">
              Shop
            </a>
            <a href="#about" className="hover:text-[#C75B12] transition">
              Nosotros
            </a>
            <a href="#contact" className="hover:text-[#C75B12] transition">
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          alt="Streetwear"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="uppercase tracking-[8px] text-[#C75B12] mb-4 text-sm">
            Urban Baseball Culture
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight uppercase">
            Classic Caps
            <br />
            Modern Streets
          </h2>

          <p className="text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
            Gorras urbanas inspiradas en el streetwear americano y la cultura
            clásica del béisbol.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-[#C75B12] hover:bg-[#8B1E3F] transition px-8 py-4 uppercase tracking-widest font-semibold rounded-full">
              Comprar Ahora
            </button>

            <button className="border border-white/30 hover:border-[#C75B12] transition px-8 py-4 uppercase tracking-widest rounded-full">
              Ver Colección
            </button>
          </div>
        </div>
      </section>

      <section id="shop" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-14">
            <div>
              <p className="uppercase text-[#C75B12] tracking-[5px] text-sm mb-2">
                Featured Collection
              </p>
              <h3 className="text-4xl md:text-5xl font-black uppercase">
                Drops Exclusivos
              </h3>
            </div>

            <button className="hidden md:block border border-white/20 px-6 py-3 rounded-full hover:border-[#C75B12] transition uppercase text-sm tracking-widest">
              Ver Todo
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group bg-[#151515] rounded-3xl overflow-hidden border border-white/5 hover:border-[#C75B12]/40 transition"
              >
                <div className="overflow-hidden h-[420px]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h4 className="text-2xl font-bold uppercase mb-2">
                    {product.name}
                  </h4>

                  <div className="flex items-center justify-between mt-6">
                    <p className="text-[#C75B12] text-xl font-semibold">
                      {product.price}
                    </p>

                    <button className="bg-white text-black px-5 py-2 rounded-full uppercase text-xs tracking-widest hover:bg-[#C75B12] hover:text-white transition">
                      Comprar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase text-[#8B1E3F] tracking-[5px] text-sm mb-4">
              About The Brand
            </p>

            <h3 className="text-5xl font-black uppercase leading-tight mb-6">
              Inspired By The Streets
            </h3>

            <p className="text-gray-300 text-lg leading-relaxed">
              MJ_ExclusiveCaps nace de la inspiración del béisbol clásico
              americano y el streetwear moderno. Cada diseño representa
              autenticidad, actitud y cultura urbana premium.
            </p>

            <button className="mt-8 bg-[#8B1E3F] hover:bg-[#C75B12] transition px-8 py-4 rounded-full uppercase tracking-widest text-sm">
              Conocer Más
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop"
              alt="Urban Style"
              className="rounded-3xl h-[600px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="uppercase tracking-[5px] text-[#C75B12] text-sm mb-4">
            Join The Community
          </p>

          <h3 className="text-5xl font-black uppercase mb-6">
            Follow Us On Instagram
          </h3>

          <p className="text-gray-400 text-lg mb-10">
            Mantente al día con los próximos drops, colecciones y contenido
            streetwear exclusivo.
          </p>

          <a
            href="https://instagram.com"
            target="_blank"
            className="inline-block bg-[#C75B12] hover:bg-[#8B1E3F] transition px-10 py-4 rounded-full uppercase tracking-widest"
          >
            @MJ_ExclusiveCaps
          </a>
        </div>
      </section>

      <footer
        id="contact"
        className="border-t border-white/10 py-10 px-6 text-center text-gray-500"
      >
        <h4 className="text-white text-2xl font-black tracking-widest mb-4">
          MJ_EXCLUSIVECAPS
        </h4>

        <p className="mb-6">Urban Baseball Culture</p>

        <div className="flex justify-center gap-6 text-sm uppercase tracking-widest">
          <a href="#">Instagram</a>
          <a href="#">WhatsApp</a>
          <a href="#">TikTok</a>
        </div>
      </footer>
    </div>
  );
}
