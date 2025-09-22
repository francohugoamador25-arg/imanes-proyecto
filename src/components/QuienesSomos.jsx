import React from 'react';
import { Link } from 'react-router-dom';

const QuienesSomos = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#008DD2]/5 to-cyan-500/5"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(0,141,210,0.1) 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, rgba(6,182,212,0.1) 0%, transparent 50%)`
        }}></div>
        
        <div className="relative px-6 py-20 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-[#008DD2] to-cyan-600 bg-clip-text text-transparent text-sm font-semibold tracking-widest uppercase">
                Artesanía Argentina
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-[#008DD2] via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Bienvenidos a
              </span>
              <br />
              <span className="text-slate-800">Deco Imanes</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-4xl mx-auto font-light">
              Fabricamos imanes artesanales de alta calidad que transforman tu heladera en una 
              <span className="text-[#008DD2] font-medium"> obra de arte funcional</span>
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 pb-20 max-w-6xl mx-auto">
        {/* About Us Card */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl shadow-blue-100/50 p-8 md:p-12 mb-12 border border-white/20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-[#008DD2] to-cyan-600 rounded-2xl flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">¿Quiénes somos?</h2>
          </div>
          <p className="text-lg text-slate-600 leading-relaxed">
            Somos una empresa nueva con un fuerte compromiso hacia la calidad y la creatividad. En Deco Imanes,
            creemos que los pequeños detalles marcan la diferencia. Cada pieza es elaborada a mano en nuestra sede
            en <span className="bg-gradient-to-r from-[#008DD2] to-cyan-600 bg-clip-text text-transparent font-semibold">Córdoba Capital</span>, 
            asegurando un producto final único, diseñado para durar y destacar.
          </p>
        </div>

        {/* Products Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-white/20 group hover:shadow-2xl hover:shadow-blue-200/60 transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Imanes Decorativos</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Diseños exclusivos pensados para darle un toque personal y único a tu heladera, 
              convirtiendo cada espacio en algo especial.
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-white/20 group hover:shadow-2xl hover:shadow-blue-200/60 transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Imanes Funcionales</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Además de decorar, están diseñados para sujetar notas, recetas o recordatorios 
              sin perder su estilo y elegancia.
            </p>
          </div>
        </div>

        {/* Quality Section */}
        <div className="bg-gradient-to-r from-[#008DD2]/10 via-blue-500/10 to-cyan-500/10 rounded-3xl p-8 md:p-12 mb-12 border border-[#008DD2]/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#008DD2] to-cyan-600 rounded-2xl mb-4">
              <div className="w-8 h-8 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Calidad Premium</h2>
          </div>
          <p className="text-lg text-slate-600 leading-relaxed text-center max-w-4xl mx-auto">
            Lo que distingue a Deco Imanes es nuestro compromiso con la calidad. Trabajamos solo con los mejores materiales,
            asegurando que cada imán sea duradero, resistente y visualmente atractivo. Nuestro proceso artesanal garantiza
            que cada pieza sea única y perfectamente terminada.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl shadow-blue-100/50 p-8 md:p-12 mb-12 border border-white/20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-10 text-center">¿Por qué elegir Deco Imanes?</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🏭",
                title: "Hechos a mano en Córdoba Capital",
                description: "Nos permite personalizar y mantener altos estándares de calidad en cada producto.",
                color: "from-orange-500 to-red-500"
              },
              {
                icon: "🎨",
                title: "Diseños exclusivos",
                description: "Siempre creamos nuevas ideas para ofrecer opciones frescas y originales.",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: "🚚",
                title: "Envíos a todo el país",
                description: "Llegamos a toda Argentina (excepto Tierra del Fuego) con envío seguro.",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: "⭐",
                title: "Compromiso con la satisfacción",
                description: "Nos esforzamos por superar tus expectativas con un gran servicio al cliente.",
                color: "from-blue-500 to-cyan-500"
              }
            ].map((item, index) => (
              <div key={index} className="group">
                <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-white/50 transition-all duration-300">
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-[#008DD2] to-cyan-600 rounded-3xl p-8 md:p-12 shadow-2xl shadow-blue-200/50">
            <p className="text-2xl md:text-3xl font-light text-white mb-4">
              Deco Imanes es más que una marca de imanes
            </p>
            <p className="text-3xl md:text-4xl font-bold text-white">
              ¡Es una invitación a darle vida a tus espacios con un toque único y personal!
            </p>
            <div className="mt-8">
              <Link to={'/product'} className="bg-white text-[#008DD2] px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
                Diseña tu imán
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuienesSomos;