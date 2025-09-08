// src/pages/Combos.jsx
import React, { useMemo, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import useSWR from "swr";
import clienteAxios from "../config/axios";
import useCont from "../hooks/useCont";
import Resumen from "../components/Resumen";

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

const Combos = () => {
    const { handleAddCart } = useCont();

    const { id } = useParams();
    const token = typeof window !== "undefined" ? localStorage.getItem("AUTH_TOKEN") : null;
    const baseURL = clienteAxios?.defaults?.baseURL || "";
  const [mostrarResumen, setMostrarResumen] = useState(false);

    const [loadingPantalla, setLoadingPantalla] = useState(false);
    const [current, setCurrent] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const fetcher = () =>
        clienteAxios(`/api/productos/${id}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
        }).then((r) => r.data);

    const { data, error, isLoading } = useSWR(id ? `/api/productos/${id}` : null, fetcher);
    const combo = data?.data || data || null;

    const imagenes = useMemo(() => {
        const arr = parseImagenes(combo?.imagen).filter(Boolean);
        return arr.length ? arr.map((src) => toAbsoluteUrl(src, baseURL)) : ["/placeholder.png"];
    }, [combo, baseURL]);

    const precioFmt =
        typeof combo?.precio !== "undefined" ? `$${Number(combo.precio).toLocaleString()}` : null;

    const dec = () => setQuantity((q) => Math.max(1, Number(q) - 1));
    const inc = () => setQuantity((q) => Math.max(1, Number(q) + 1));
    const onQtyChange = (e) => {
        const v = Number(e.target.value);
        if (Number.isNaN(v)) return;
        setQuantity(Math.max(1, v));
    };

    const handleAddToCart = useCallback(async () => {
        if (!combo) return;
        try {
            setLoadingPantalla(true);

            // arma el carrito de acuerdo a tu contexto
            const carrito = {
                id: combo.id,
                category: combo.categoria_id,
                quantity: quantity,
                precioUnidad: combo.precio,
            };

            console.log("Agregar al carrito:", carrito);
            const ok = await handleAddCart(carrito);
            // si tu handleAddCart retorna boolean, podrías dar feedback:
            if (!ok) {
                alert("No se pudo agregar al carrito.");
            }
            setMostrarResumen(true);
        } catch (e) {
            console.error(e);
            alert("Ocurrió un error al agregar al carrito.");
        } finally {
            setLoadingPantalla(false);
        }
    }, [combo, quantity, imagenes, handleAddCart]);

    // Loading
    if (isLoading) {
        return (
            <div className="p-4 max-w-6xl mx-auto">
                {loadingPantalla && (
                    <div className="fixed inset-0 bg-white/75 flex flex-col justify-center items-center z-50">
                        <div className="w-12 h-12 border-4 border-[#34C6F3] border-t-transparent rounded-full animate-spin mb-4" />
                        <p className="text-gray-800 text-lg font-semibold">Procesando…</p>
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <div className="w-full aspect-[4/3] bg-gray-200 rounded-2xl animate-pulse" />
                        <div className="mt-3 grid grid-cols-5 gap-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="h-20 bg-gray-200 rounded-xl animate-pulse" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="h-8 w-2/3 bg-gray-200 rounded mb-3 animate-pulse" />
                        <div className="h-4 w-full bg-gray-200 rounded mb-2 animate-pulse" />
                        <div className="h-4 w-5/6 bg-gray-200 rounded mb-2 animate-pulse" />
                        <div className="h-4 w-1/2 bg-gray-200 rounded mb-6 animate-pulse" />
                        <div className="h-10 w-40 bg-gray-200 rounded animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    if (error) return <p className="p-4 text-red-600">Error al cargar el combo.</p>;
    if (!combo) return <p className="p-4 text-gray-600">Combo no encontrado.</p>;

    return (
        <div className="p-4 max-w-6xl mx-auto">
            {loadingPantalla && (
                <div className="fixed inset-0 bg-white/75 flex flex-col justify-center items-center z-50">
                    <div className="w-12 h-12 border-4 border-[#34C6F3] border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-gray-800 text-lg font-semibold">Procesando…</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Galería */}
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Miniaturas */}
                    <div className="order-2 md:order-1 md:w-24 md:flex-shrink-0">
                        <div className="grid grid-cols-5 md:grid-cols-1 gap-2">
                            {imagenes.map((src, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrent(idx)}
                                    className={`border rounded-xl overflow-hidden focus:outline-none focus:ring transition ${current === idx ? "ring-2 ring-blue-600 border-blue-600" : "border-gray-200"
                                        }`}
                                    title={`Imagen ${idx + 1}`}
                                >
                                    <img src={src} alt={`Thumb ${idx + 1}`} className="w-full h-20 object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Imagen grande */}
                    <div className="order-1 md:order-2 flex-1">
                        <div className="aspect-[4/3] w-full bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden">
                            <img
                                src={imagenes[current]}
                                alt={`${combo.nombre || "Combo"} - imagen ${current + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Info */}
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">{combo.nombre}</h1>

                    {precioFmt && <p className="mt-3 text-2xl font-bold">{precioFmt}</p>}

                    {combo.descripcion && (
                        <div className="mt-4 text-gray-700 whitespace-pre-line">{combo.descripcion}</div>
                    )}

                    {typeof combo.disponible !== "undefined" && (
                        <div className="mt-4">
                            <span
                                className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${combo.disponible ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                    }`}
                            >
                                {combo.disponible ? "Disponible" : "No disponible"}
                            </span>
                        </div>
                    )}

                    {/* Quantity + Add to cart */}
                    <div className="mt-6 flex items-stretch gap-3">
                        <div className="flex items-center border rounded-xl overflow-hidden">
                            <button
                                type="button"
                                onClick={dec}
                                className="px-3 py-2 text-lg font-bold hover:bg-gray-100"
                                aria-label="Disminuir cantidad"
                            >
                                –
                            </button>
                            <input
                                type="number"
                                min={1}
                                step={1}
                                value={quantity}
                                onChange={onQtyChange}
                                className="w-20 text-center outline-none py-2"
                            />
                            <button
                                type="button"
                                onClick={inc}
                                className="px-3 py-2 text-lg font-bold hover:bg-gray-100"
                                aria-label="Aumentar cantidad"
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={combo.disponible === 0 || combo.disponible === false}
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition"
                        >
                            Agregar al carrito
                        </button>
                    </div>

                    {/* (Opcional) info adicional — stock, SKU, etc. */}
                </div>
            </div>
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
        </div>
    );
};

export default Combos;
