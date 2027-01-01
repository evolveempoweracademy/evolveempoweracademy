import React from "react";
import Image from "next/image";
import { CERTIFICATE_LOGOS } from "@/data/site-data";

export function CertificatesGallery() {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-8">
      {CERTIFICATE_LOGOS.map((cert) => (
        <div
          key={cert.id}
          className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-ivory-300 bg-white p-6 sm:p-8"
        >
          <div className="relative h-full w-full">
            <Image
              src={cert.image}
              alt={cert.name}
              fill
              sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 80vw"
              className="object-contain"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
