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
  // normaliza: quita dobles barras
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
  params.append("disponible", 1);         // opcional: solo disponibles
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
      <div className="p-4">
        <div className="h-6 w-40 bg-gray-200 rounded mb-3 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border rounded-xl p-3">
              <div className="w-full h-40 bg-gray-200 rounded-lg mb-3 animate-pulse" />
              <div className="h-4 w-3/4 bg-gray-200 rounded mb-2 animate-pulse" />
              <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="p-4 text-red-600">Ocurrió un error al cargar los combos.</p>;
  }

  if (!productos.length) {
    return (
      <section className="px-4 py-6">
        <h3 className="text-2xl font-semibold mb-2">Combos</h3>
        <p className="text-gray-600">No hay combos disponibles por el momento.</p>
      </section>
    );
  }

  return (
    <section className="px-4 py-6">
      <div className="mb-4 flex items-end justify-between">
        <h3 className="text-2xl font-semibold">Combos</h3>
        <Link to="/productos?categoria_id=2" className="text-sm text-blue-600 hover:underline">
          Ver todos
        </Link>
      </div>

      {/* Swiper principal de combos */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 16 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 24 },
        }}
        className="!pb-10"
      >
        {productos.map((p) => {
          const imagenes = parseImagenes(p.imagen)
            .filter(Boolean)
            .map((src) => toAbsoluteUrl(src, baseURL));

          return (
            <SwiperSlide key={p.id}>
              <article className="bg-white border rounded-2xl shadow-sm overflow-hidden h-full flex flex-col">
                {/* Swiper interno de imágenes del combo */}
                <div className="relative">
                  <Swiper
                    modules={[Navigation, Pagination, A11y]}
                    pagination={{ clickable: true }}
                    navigation
                    spaceBetween={8}
                    slidesPerView={1}
                    className="aspect-[4/3] bg-gray-50"
                  >
                    {(imagenes.length ? imagenes : ["/placeholder.png"]).map((imgSrc, idx) => (
                      <SwiperSlide key={`${p.id}-img-${idx}`}>
                        <Link to={`/combos/${p.id}`} className="block w-full h-full">
                          <img
                            src={`${imgSrc}`}
                            alt={`${p?.nombre || "Combo"} ${idx + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </Link>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Info del combo */}
                <div className="p-4 flex-1 flex flex-col">
                  <h4 className="font-semibold text-gray-900 line-clamp-2">{p.nombre}</h4>

                  {p.descripcion && (
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{p.descripcion}</p>
                  )}

                  {typeof p.precio !== "undefined" && (
                    <p className="mt-2 text-lg font-bold">
                      ${Number(p.precio).toLocaleString()}
                    </p>
                  )}

                  <div className="mt-auto pt-3">
                    <Link
                      to={`/combos/${p.id}`}
                      className="inline-flex items-center justify-center w-full text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-lg px-4 py-2 transition"
                    >
                      Ver detalle
                    </Link>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default CombosList;