"use client";

import { useState } from "react";
import Picture from "@/components/Picture";
import type { Img } from "@/lib/catalog";

export default function Gallery({ images, name }: { images: Img[]; name: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="aspect-square overflow-hidden bg-[#f4f2ee]">
        <Picture key={i} img={images[i]} alt={images.length > 1 ? `${name}, photo ${i + 1} of ${images.length}` : name} sizes="(min-width: 1024px) 55vw, 100vw" priority className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <ul className="mt-4 flex gap-3" aria-label="Photos">
          {images.map((img, n) => (
            <li key={n}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show photo ${n + 1}`}
                aria-current={n === i}
                className={`block h-20 w-20 overflow-hidden border-2 bg-[#f4f2ee] md:h-24 md:w-24 ${n === i ? "border-teal-deep" : "border-transparent hover:border-line"}`}
              >
                <Picture img={img} alt="" sizes="96px" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
