"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { models } from "@/lib/data";

export default function HomePage() {
  const categories = useMemo(
    () => ["Todas", ...Array.from(new Set(models.map((m) => m.category)))],
    []
  );
  const [category, setCategory] = useState("Todas");
  const filteredModels = models.filter(
    (m) => category === "Todas" || m.category === category
  );

  return (
    <>
      <section className="bg-blue-600 text-white py-16 text-center">
        <h2 className="text-4xl font-bold mb-3">Modelos 3D em SketchUp</h2>
        <p className="mb-6">Sua biblioteca de modelos pronta para download</p>
      </section>
      <div className="px-6 pt-6 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-2xl border ${category === cat ? "bg-blue-600 text-white border-blue-600" : "bg-white hover:bg-gray-100"}`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredModels.map((model) => (
          <Card
            key={model.id}
            className="shadow-lg hover:shadow-xl transition cursor-pointer"
          >
            <Link href={`/produto/${model.id}`}>
              <img
                src={model.images[0]}
                alt={model.name}
                className="rounded-t-2xl aspect-video object-cover"
              />
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold">{model.name}</h3>
                <p className="text-sm text-gray-500">{model.category}</p>
                <p className="font-bold mt-2">R$ {model.price.toFixed(2)}</p>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </>
  );
}
