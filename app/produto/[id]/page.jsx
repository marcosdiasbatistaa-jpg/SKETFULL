"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { models } from "@/lib/data";

export default function ProductPage() {
  const { id } = useParams();
  const model = models.find((m) => m.id === Number(id));

  if (!model)
    return (
      <div className="px-4 md:px-8 py-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>
        <p className="text-red-600">Produto não encontrado.</p>
      </div>
    );

  return (
    <div className="px-4 md:px-8 py-6">
      <Link
        href="/"
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {model.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={model.name}
              className="rounded-2xl w-full aspect-video object-cover"
            />
          ))}
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2">{model.name}</h2>
          <p className="text-gray-500 mb-4">{model.category}</p>
          <p className="text-3xl font-semibold mb-4">
            R$ {model.price.toFixed(2)}
          </p>
          <p className="mb-4 text-gray-700">{model.description}</p>
          <ul className="text-sm text-gray-700 grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
            <li>
              <span className="font-semibold">Versão:</span> {model.version}
            </li>
            <li>
              <span className="font-semibold">Tamanho:</span> {model.sizeMB} MB
            </li>
            <li>
              <span className="font-semibold">Polígonos:</span> {model.polys}
            </li>
            <li>
              <span className="font-semibold">Materiais:</span>{" "}
              {model.materials.join(", ")}
            </li>
          </ul>
          <div className="flex gap-3">
            <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-xl">
              Adicionar ao Carrinho
            </button>
            <Link href="/checkout" className="flex-1">
              <button className="w-full bg-green-600 text-white px-4 py-2 rounded-xl">
                Comprar Agora
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
