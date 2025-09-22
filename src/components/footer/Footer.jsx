import logo from '../../assets/img/logo.png';
import logoWhatsapp from '../../assets/img/logo-whatsapp.png';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import ReactWhatsapp, { FloatingWhatsApp } from 'react-floating-whatsapp';
import { useState } from 'react';
import useCont from '../../hooks/useCont';
import Resumen from '../Resumen';

export default function Footer() {
      const [mostrarResumen, setMostrarResumen] = useState(false);
      const { handleAgregarPedido, handleAddCart, producto, pedido } = useCont();

    return (
        <footer className="bg-[#fefbf5] border-t border-neutral-200 py-12 mt-20 text-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 items-start text-center md:text-left">

                {/* Logo y derechos */}
                <div className="flex flex-col items-center md:items-start space-y-3">
                    <img src={logo} alt="Logo DecoImanes" className="h-10 w-auto" />
                    <p className="text-xs text-gray-500">
                        © 2024 DecoImanes. Todos los derechos reservados.
                    </p>
                </div>

                {/* Espacio vacío para equilibrio visual */}
                <div className="hidden md:block"></div>

                {/* Redes sociales y contacto */}
                <div className="flex flex-col items-center md:items-end space-y-3">
                    <div className="flex space-x-4">
                        <a
                            href="https://www.facebook.com/share/1GsH7qF1eN/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                            className="text-gray-600 hover:text-blue-600 transition"
                        >
                            <FaFacebook className="text-2xl" />
                        </a>
                        <a
                            href="https://www.instagram.com/decoimanes.ok?utm_source=qr&igsh=bjB3ZGJoeXpwam9v"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="text-gray-600 hover:text-pink-500 transition"
                        >
                            <FaInstagram className="text-2xl" />
                        </a>
                    </div>
                    <p className="text-sm">info@decoimanes.com</p>
                </div>

            </div>
            <button
                onClick={() => setMostrarResumen(true)}
                className="fixed bottom-20 right-9 transform -translate-y-1/2 bg-[#34C6F3] hover:bg-[#28b0dc] text-white p-4 rounded-full shadow-lg z-50"
                title="Ver carrito"
            >
                {/* Badge de cantidad */}
                {pedido.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md z-50">
                        {pedido.length}
                    </span>
                )}

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.3 5.4a1 1 0 001 .6h11.4a1 1 0 001-.6L20 13M9 21h.01M15 21h.01"
                    />
                </svg>
            </button>
            <FloatingWhatsApp
                phoneNumber="5493513222522"
                accountName="DecoImanes"
                avatar={logoWhatsapp}
                chatMessage="¡Hola! 👋 Somos DecoImanes. ¿En qué podemos ayudarte hoy?"
                placeholder="Escribí tu consulta acá..."
                statusMessage="Imanes únicos para momentos inolvidables"
                darkMode={false}
                allowClickAway={true}
                allowEsc={true}
                notification={true}
                notificationSound={false}
                notificationLoop={3}
                messageDelay={1}
                notificationDelay={10}
                chatboxHeight={380}
                className="floating-wsp"
                chatboxClassName="floating-wsp-chat"
                buttonStyle={{
                    backgroundColor: '#25D366',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)',
                    borderRadius: '50%',
                }}
                chatboxStyle={{
                    backgroundColor: '#ffffff',
                    color: '#333333',
                    fontFamily: 'Inter, sans-serif',
                    borderRadius: '12px',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
                }}
            />

      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-gray-100 shadow-lg p-6 transform transition-transform duration-300 z-50
    ${mostrarResumen ? 'translate-x-0' : 'translate-x-full'}
  `}
      >
        {/* Botón cerrar */}
        <button
          onClick={() => setMostrarResumen(false)}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition"
          title="Cerrar resumen"
        >
          ✕
        </button>

        <Resumen />
      </aside>
        </footer>
    );
}
