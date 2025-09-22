// src/components/CombosList.jsx
import React, { useMemo } from "react";
import useSWR from "swr";
import { Link } from "react-router-dom";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import clienteAxios from "../../config/axios";

const toAbsoluteUrl = (path, base) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return `${import.meta.env.VITE_API_URL}public/storage/uploads/${clean}`;
};

const parseImagenes = (imagenField) => {
  if (!imagenField) return [];
  try {
    if (Array.isArray(imagenField)) return imagenField;
    if (typeof imagenField === "string") {
      const arr = JSON.parse(imagenField);
      return Array.isArray(arr) ? arr : [];
    }
    return [];
  } catch {
    return [];
  }
};

const CombosList = () => {
  const token = typeof window !== "undefined" ? localStorage.getItem("AUTH_TOKEN") : null;
  const baseURL = clienteAxios?.defaults?.baseURL || "";

  // Solo combos (categoria 2)
  const params = new URLSearchParams();
  params.append("categoria_id", 2);
  params.append("disponible", 1);
  params.append("ordenar_por", "created_at");
  params.append("direccion", "desc");
  params.append("per_page", 20);
  const query = params.toString();

  const fetcher = () =>
    clienteAxios(`/api/productos?${query}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }).then((r) => r.data);

  const { data, error, isLoading } = useSWR(`/api/productos?${query}`, fetcher);
  const productos = useMemo(() => (Array.isArray(data?.data) ? data.data : []), [data]);

  if (isLoading) {
    return (
      <div className="px-4 py-8">
        <div className="h-8 w-48 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg mb-6 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="group">
              <div className="bg-white border border-gray-100 rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <div className="w-full h-48 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 animate-pulse" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
                <div className="space-y-3">
                  <div className="h-5 w-3/4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse" />
                  <div className="h-4 w-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded animate-pulse" />
                  <div className="h-4 w-2/3 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded animate-pulse" />
                  <div className="h-6 w-1/3 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg animate-pulse" />
                  <div className="h-10 w-full bg-gradient-to-r from-red-100 via-red-200 to-red-100 rounded-xl animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-8">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h4 className="text-red-900 font-semibold">Error al cargar</h4>
              <p className="text-red-700">Ocurrió un error al cargar los combos. Intenta nuevamente.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!productos.length) {
    return (
      <section className="px-4 py-12">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No hay combos disponibles</h3>
          <p className="text-gray-600 max-w-md mx-auto">Por el momento no tenemos combos disponibles. ¡Vuelve pronto para ver nuestras nuevas ofertas!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-8">
      {/* Header con gradiente y mejor tipografía */}
      <div className="mb-8 flex items-end justify-around">
        <div>
          <h3 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent mb-2">
            Combos Especiales
          </h3>
          <p className="text-gray-600 text-lg">Descubre nuestras mejores combinaciones</p>
        </div>
        <Link 
          to="/combos" 
          className="group inline-flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
        >
          <span>Ver todos</span>
          <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      {/* Swiper principal con estilos mejorados */}
      <div className="relative w-full max-w-5xl mx-auto">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, A11y]}
          navigation={{
            prevEl: '.swiper-button-prev-custom',
            nextEl: '.swiper-button-next-custom',
          }}
          pagination={{ 
            clickable: true,
            dynamicBullets: true,
            bulletClass: 'swiper-pagination-bullet !bg-red-500 !opacity-40',
            bulletActiveClass: 'swiper-pagination-bullet-active !bg-red-600 !opacity-100 !scale-125'
          }}
          autoplay={{ 
            delay: 4500, 
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1280: { slidesPerView: 4, spaceBetween: 28 },
          }}
          className="!pb-12"
        >
          {productos.map((p) => {
            const imagenes = parseImagenes(p.imagen)
              .filter(Boolean)
              .map((src) => toAbsoluteUrl(src, baseURL));

            return (
              <SwiperSlide key={p.id}>
                <article className="group h-full">
                  <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col">
                    
                    {/* Contenedor de imagen con overlay gradiente */}
                    <div className="relative overflow-hidden">
                      <Swiper
                        modules={[Navigation, Pagination, A11y]}
                        pagination={{ 
                          clickable: true,
                          bulletClass: 'swiper-pagination-bullet !bg-white/70 !w-2 !h-2',
                          bulletActiveClass: 'swiper-pagination-bullet-active !bg-white !w-3 !h-3'
                        }}
                        navigation={{
                          prevEl: `.combo-nav-prev-${p.id}`,
                          nextEl: `.combo-nav-next-${p.id}`,
                        }}
                        spaceBetween={0}
                        slidesPerView={1}
                        className="aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100"
                      >
                        {(imagenes.length ? imagenes : ["/placeholder.png"]).map((imgSrc, idx) => (
                          <SwiperSlide key={`${p.id}-img-${idx}`}>
                            <Link to={`/combos/${p.id}`} className="block relative w-full h-full group-hover:scale-105 transition-transform duration-700">
                              <img
                                src={`${imgSrc}`}
                                alt={`${p?.nombre || "Combo"} ${idx + 1}`}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                              {/* Overlay gradiente */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              
                              {/* Badge de "Nuevo" si es reciente */}
                              {idx === 0 && (
                                <div className="absolute top-4 left-4">
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg">
                                    Combo Especial
                                  </span>
                                </div>
                              )}
                            </Link>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                      
                      {/* Navegación personalizada para imágenes */}
                      {imagenes.length > 1 && (
                        <>
                          <button className={`combo-nav-prev-${p.id} absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex items-center justify-center hover:bg-white hover:scale-110`}>
                            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button className={`combo-nav-next-${p.id} absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex items-center justify-center hover:bg-white hover:scale-110`}>
                            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>

                    {/* Contenido de la card */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h4 className="font-bold text-xl text-gray-900 line-clamp-2 mb-3 group-hover:text-red-600 transition-colors duration-300">
                        {p.nombre}
                      </h4>

                      {p.descripcion && (
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4 flex-grow">
                          {p.descripcion}
                        </p>
                      )}

                      {/* Precio con animación */}
                      {typeof p.precio !== "undefined" && (
                        <div className="mb-6">
                          <p className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
                            ${Number(p.precio).toLocaleString()}
                          </p>
                        </div>
                      )}

                      {/* Botón mejorado */}
                      <div className="mt-auto">
                        <Link
                          to={`/combos/${p.id}`}
                          className="group/btn inline-flex items-center justify-center w-full text-sm font-semibold bg-gradient-to-r from-red-400 to-red-500 hover:from-red-700 hover:to-red-800 text-white rounded-2xl px-6 py-3.5 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-red-500/25 active:scale-[0.98]"
                        >
                          <span>Ver detalles</span>
                          <svg className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Navegación principal personalizada */}
        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10 flex items-center justify-center hover:bg-red-50 hover:border-red-200 hover:scale-110 group">
          <svg className="w-5 h-5 text-gray-600 group-hover:text-red-600 transform group-hover:-translate-x-0.5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10 flex items-center justify-center hover:bg-red-50 hover:border-blue-200 hover:scale-110 group">
          <svg className="w-5 h-5 text-gray-600 group-hover:text-red-600 transform group-hover:translate-x-0.5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default CombosList;