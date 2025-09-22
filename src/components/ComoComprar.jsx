import { FaCamera, FaClipboardCheck, FaBoxOpen, FaClock, FaMoneyCheckAlt, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function ComoComprar() {
    return (
        <section className="relative bg-gradient-to-br from-[#fefbf5] via-white to-[#fef8f0] py-24 px-4 overflow-hidden" id="como-comprar">
            {/* Elementos decorativos de fondo */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-[#EF2B2D]/10 to-[#F8D541]/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-32 right-16 w-40 h-40 bg-gradient-to-br from-[#0A4FA0]/10 to-[#34C6F3]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-[#F8D541]/15 to-[#34C6F3]/15 rounded-full blur-2xl animate-pulse delay-500"></div>
            
            <div className="relative z-10 max-w-7xl mx-auto">
                
                {/* Header mejorado */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#EF2B2D]/10 to-[#F8D541]/10 backdrop-blur-sm border border-[#EF2B2D]/20 rounded-full px-6 py-2 shadow-lg mb-6">
                        <div className="w-2 h-2 bg-gradient-to-r from-[#EF2B2D] to-[#F8D541] rounded-full animate-pulse"></div>
                        <span className="text-sm font-semibold text-[#0A4FA0]">✨ Proceso Simple y Rápido</span>
                    </div>
                    
                    <h2 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-[#0A4FA0] to-gray-900 bg-clip-text text-transparent mb-4">
                        ¿Cómo Comprar?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Un proceso diseñado para ser fácil, rápido y completamente seguro
                    </p>
                    
                    {/* Línea decorativa */}
                    <div className="flex items-center justify-center space-x-4 mt-6">
                        <div className="h-1 w-16 bg-gradient-to-r from-[#EF2B2D] to-[#F8D541] rounded-full"></div>
                        <div className="h-1 w-8 bg-gradient-to-r from-[#0A4FA0] to-[#34C6F3] rounded-full animate-pulse"></div>
                        <div className="h-1 w-12 bg-gradient-to-r from-[#F8D541] to-[#34C6F3] rounded-full"></div>
                    </div>
                </div>

                {/* Pasos con diseño profesional */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {/* Paso 1 */}
                    <div className="group relative">
                        <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-[#EF2B2D]/10 transition-all duration-500 transform hover:-translate-y-2 text-center space-y-6 h-full">
                            <div className="relative inline-flex items-center justify-center">
                                <div className="w-20 h-20 bg-gradient-to-br from-[#EF2B2D]/20 to-[#F8D541]/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaCamera className="text-3xl text-[#EF2B2D] group-hover:text-[#F8D541] transition-colors duration-300" />
                                </div>
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#EF2B2D] to-[#F8D541] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                                    1
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#EF2B2D] transition-colors duration-300">
                                Elegí tus fotos favoritas
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Subí las imágenes que querés convertir en imanes únicos y personalizados.
                            </p>
                            
                            {/* Progreso visual */}
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-2 h-2 bg-[#EF2B2D] rounded-full animate-pulse"></div>
                                <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="w-1/3 h-full bg-gradient-to-r from-[#EF2B2D] to-[#F8D541] rounded-full"></div>
                                </div>
                                <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    {/* Paso 2 */}
                    <div className="group relative">
                        <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-[#0A4FA0]/10 transition-all duration-500 transform hover:-translate-y-2 text-center space-y-6 h-full">
                            <div className="relative inline-flex items-center justify-center">
                                <div className="w-20 h-20 bg-gradient-to-br from-[#0A4FA0]/20 to-[#34C6F3]/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaClipboardCheck className="text-3xl text-[#0A4FA0] group-hover:text-[#34C6F3] transition-colors duration-300" />
                                </div>
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#0A4FA0] to-[#34C6F3] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                                    2
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#0A4FA0] transition-colors duration-300">
                                Confirmá cantidad y datos
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Te pedimos tus datos de envío y especificás cuántos imanes necesitás.
                            </p>
                            
                            {/* Progreso visual */}
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-2 h-2 bg-[#EF2B2D] rounded-full"></div>
                                <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="w-2/3 h-full bg-gradient-to-r from-[#0A4FA0] to-[#34C6F3] rounded-full"></div>
                                </div>
                                <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    {/* Paso 3 */}
                    <div className="group relative">
                        <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 transform hover:-translate-y-2 text-center space-y-6 h-full">
                            <div className="relative inline-flex items-center justify-center">
                                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaBoxOpen className="text-3xl text-green-600 group-hover:text-green-500 transition-colors duration-300" />
                                </div>
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                                    3
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                                ¡Listo! Los preparamos para vos
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                En pocos días te llegan a tu casa.
                                <br />
                                <span className="text-red-500 font-semibold">¡Hechos con mucho amor ❤️!</span>
                            </p>
                            
                            {/* Progreso visual completo */}
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <div className="w-12 h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full"></div>
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Información adicional con diseño moderno */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Información de entrega */}
                    <div className="group bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-yellow-500/10 transition-all duration-500 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-yellow-600 group-hover:text-yellow-500 transition-colors duration-300">
                                Información de entrega
                            </h4>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                                <p className="text-gray-700">
                                    <strong className="text-gray-900">Dentro de circunvalación de Córdoba:</strong> Nos contactaremos para coordinar la entrega personalizada.
                                </p>
                            </div>
                            <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                                <p className="text-gray-700">
                                    <strong className="text-gray-900">Fuera de Córdoba:</strong> Envíos seguros a través de Andreani con tracking completo.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Política de reembolso */}
                    <div className="group bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-500 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-orange-600 group-hover:text-orange-500 transition-colors duration-300">
                                Política de reembolso
                            </h4>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            Una vez que el estado del pedido pasa a <strong className="text-orange-600">"impreso"</strong>, 
                            <strong className="text-red-600"> no será reembolsable</strong>. 
                            Recomendamos revisar cuidadosamente las imágenes antes de confirmar la compra.
                        </p>
                    </div>

                    {/* Método de pago */}
                    <div className="group bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-blue-600 group-hover:text-blue-500 transition-colors duration-300">
                                Método de pago
                            </h4>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            Los pagos se procesan de forma segura a través de <strong className="text-blue-600">Mercado Pago</strong>. 
                            Podés usar tarjeta de crédito, débito o dinero en cuenta. Nunca solicitaremos datos fuera de la plataforma.
                        </p>
                    </div>

                    {/* Tiempos de entrega */}
                    <div className="group bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-green-500/10 transition-all duration-500 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-green-600 group-hover:text-green-500 transition-colors duration-300">
                                Tiempos de entrega
                            </h4>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            El tiempo estimado de entrega es de <strong className="text-green-600">3 a 5 días hábiles</strong> dentro de Córdoba. 
                            Para otras provincias puede variar según la logística de Andreani.
                        </p>
                    </div>

                    {/* Pedidos mayoristas - Ancho completo */}
                    <div className="lg:col-span-2 group bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-500 transform hover:-translate-y-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-purple-600 group-hover:text-purple-500 transition-colors duration-300">
                                Pedidos mayoristas
                            </h4>
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-700 leading-relaxed">
                                Si necesitás realizar un <strong className="text-purple-600">pedido mayorista</strong>, por favor completá el formulario disponible en nuestra sección&nbsp;
                                <Link
                                    to="/mayorista"
                                    className="inline-flex items-center space-x-1 text-red-500 font-semibold hover:text-red-600 transition-colors duration-200 hover:underline"
                                >
                                    <span>Mayorista</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </Link>
                                . Nos pondremos en contacto a la brevedad.
                            </p>
                            <div className="flex items-center space-x-3 p-4 bg-white/70 backdrop-blur-sm rounded-2xl border border-purple-200">
                                <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <p className="text-gray-700">
                                    También podés comunicarte directamente por <strong>WhatsApp</strong> usando el botón flotante que ves en pantalla.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}