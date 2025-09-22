import { CloudArrowUpIcon, LockClosedIcon, ServerIcon } from '@heroicons/react/20/solid'
import Gallery from './Gallery'
import { Link } from 'react-router-dom'
import backgroundD from '../assets/img/fondo-1000-600.png';
import Popup from './PopUp';

const features = [
  {
    name: 'Push to deploy.',
    description:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis ratione.',
    icon: CloudArrowUpIcon,
  },
  {
    name: 'SSL certificates.',
    description: 'Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.',
    icon: LockClosedIcon,
  },
  {
    name: 'Database backups.',
    description: 'Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.',
    icon: ServerIcon,
  },
]

export default function FeatureSection() {
  return (
    <>
      <div
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${backgroundD})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Overlay con gradiente para mejor legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-white/70 backdrop-blur-[2px]"></div>

        {/* Elementos decorativos flotantes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-[#EF2B2D]/20 to-[#F8D541]/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-to-br from-[#0A4FA0]/20 to-[#34C6F3]/20 rounded-full blur-2xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-[#F8D541]/30 to-[#34C6F3]/30 rounded-full blur-lg animate-bounce delay-1000"></div>

        {/* Contenido principal */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Columna izquierda - Contenido principal */}
            <div className="text-left space-y-8">

              {/* Badge superior */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#EF2B2D]/10 to-[#F8D541]/10 backdrop-blur-sm border border-[#EF2B2D]/20 rounded-full px-4 py-2 shadow-lg">
                <div className="w-2 h-2 bg-gradient-to-r from-[#EF2B2D] to-[#F8D541] rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-[#0A4FA0]">✨ Personalización Premium</span>
              </div>

              {/* Título principal con animaciones */}
              <div className="space-y-4">
                <h1 className="font-bold text-5xl lg:text-7xl leading-tight tracking-tight">
                  <span className="inline-block text-[#EF2B2D] transform hover:scale-105 transition-transform duration-300 cursor-default">
                    Imanes
                  </span>{' '}
                  <span className="inline-block text-[#F8D541] transform hover:scale-105 transition-transform duration-300 delay-100 cursor-default drop-shadow-lg">
                    únicos
                  </span>
                  <br />
                  <span className="inline-block text-[#0A4FA0] transform hover:scale-105 transition-transform duration-300 delay-200 cursor-default">
                    para
                  </span>{' '}
                  <span className="inline-block text-[#34C6F3] transform hover:scale-105 transition-transform duration-300 delay-300 cursor-default drop-shadow-lg">
                    momentos
                  </span>
                  <br />
                  <span className="inline-block text-[#0A4FA0] transform hover:scale-105 transition-transform duration-300 delay-400 cursor-default">
                    inolvidables
                  </span>
                </h1>

                {/* Línea decorativa animada */}
                <div className="flex items-center space-x-4">
                  <div className="h-1 w-16 bg-gradient-to-r from-[#EF2B2D] to-[#F8D541] rounded-full"></div>
                  <div className="h-1 w-8 bg-gradient-to-r from-[#0A4FA0] to-[#34C6F3] rounded-full animate-pulse"></div>
                  <div className="h-1 w-12 bg-gradient-to-r from-[#F8D541] to-[#34C6F3] rounded-full"></div>
                </div>
              </div>

              {/* Descripción mejorada */}
              <div className="space-y-4">
                <p className="text-xl lg:text-2xl text-[#0A4FA0] font-medium leading-relaxed">
                  Convertí tus fotos favoritas en imanes personalizados.
                </p>
                <p className="text-lg text-[#0A4FA0]/80 leading-relaxed">
                  Perfectos para regalar o decorar tu heladera con estilo único.
                </p>
              </div>

              {/* Estadísticas o features rápidas */}
              <div className="grid grid-cols-3 gap-8 py-6">
                <div className="text-center group cursor-default">
                  <div className="text-2xl font-bold text-[#EF2B2D] group-hover:scale-110 transition-transform duration-300">
                    +1000
                  </div>
                  <div className="text-sm text-[#0A4FA0]/70">Fotos procesadas</div>
                </div>
                <div className="text-center group cursor-default">
                  <div className="text-2xl font-bold text-[#0A4FA0] group-hover:scale-110 transition-transform duration-300">
                    Envío
                  </div>
                  <div className="text-sm text-[#0A4FA0]/70">Express</div>
                </div>
                <div className="text-center group cursor-default">
                  <div className="text-2xl font-bold text-[#34C6F3] group-hover:scale-110 transition-transform duration-300">
                    100%
                  </div>
                  <div className="text-sm text-[#0A4FA0]/70">Satisfacción</div>
                </div>
              </div>

              {/* Botones mejorados */}
              <div className="flex flex-col sm:flex-row gap-6 pt-4">
                <Link
                  to="/product"
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-red-500/25 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center space-x-3">
                    <span className="text-xl">📤</span>
                    <span>Subí tu foto</span>
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>

                <Link
                  to="/ejemplos"
                  className="group relative inline-flex items-center justify-center px-2 py-2 text-sm font-semibold text-red-600 bg-white hover:bg-red-50 border-2 border-red-200 hover:border-red-300 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-red-500/10 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-50 to-red-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center space-x-3">
                    <span className="text-l">🔍</span>
                    <span>Ver ejemplos</span>
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </span>
                </Link>
                <div className="">
                  <Popup />
                </div>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center space-x-6 pt-8 border-t border-[#0A4FA0]/10">
                <div className="flex items-center space-x-2 text-sm text-[#0A4FA0]/70">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Calidad garantizada</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-[#0A4FA0]/70">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span>Pago seguro</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-[#0A4FA0]/70">
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>5★ en reseñas</span>
                </div>
              </div>
            </div>

            {/* Columna derecha - Elemento visual/interactivo */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Círculo principal con gradiente */}
                <div className="w-96 h-96 bg-gradient-to-br from-[#EF2B2D]/20 via-[#F8D541]/20 to-[#34C6F3]/20 rounded-full backdrop-blur-sm border border-white/30 shadow-2xl flex items-center justify-center">

                  {/* Círculo interno */}
                  <div className="w-80 h-80 bg-gradient-to-br from-white/40 to-white/20 rounded-full backdrop-blur-md border border-white/40 flex items-center justify-center">

                    {/* Contenido central */}
                    <div className="text-center space-y-4">
                      <div className="text-6xl animate-bounce">🧲</div>
                      <div className="text-2xl font-bold text-[#0A4FA0]">¡Calidad Premium!</div>
                      <div className="text-sm text-[#0A4FA0]/70 max-w-48">
                        Materiales de alta durabilidad con impresión HD profesional
                      </div>
                    </div>
                  </div>

                  {/* Elementos flotantes alrededor */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-[#EF2B2D] to-[#F8D541] rounded-full shadow-lg animate-ping opacity-20"></div>
                  <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-to-br from-[#0A4FA0] to-[#34C6F3] rounded-full shadow-lg animate-ping opacity-30 delay-500"></div>
                  <div className="absolute top-12 -left-8 w-6 h-6 bg-gradient-to-br from-[#F8D541] to-[#34C6F3] rounded-full shadow-lg animate-pulse delay-1000"></div>
                </div>

                {/* Partículas flotantes */}
                <div className="absolute top-16 right-8 w-3 h-3 bg-[#EF2B2D] rounded-full animate-bounce delay-300"></div>
                <div className="absolute bottom-20 left-12 w-2 h-2 bg-[#34C6F3] rounded-full animate-bounce delay-700"></div>
                <div className="absolute top-32 left-4 w-4 h-4 bg-[#F8D541] rounded-full animate-pulse delay-1200"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Popup */}

      </div>
    </>
  )
}