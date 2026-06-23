"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function LightboxGallery({ images }: { images: string[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-3">
      {images.map((image, index) => (
        <Dialog key={`${image}-${index}`}>
          <DialogTrigger className="relative h-56 min-w-[320px] overflow-hidden rounded-md border border-white/10 text-left">
            <Image
              src={image}
              alt={`项目画廊 ${index + 1}`}
              fill
              sizes="320px"
              className="object-cover transition duration-500 hover:scale-105"
            />
          </DialogTrigger>
          <DialogContent>
            <div className="relative aspect-video w-full overflow-hidden rounded-md">
              <Image
                src={image}
                alt={`项目画廊大图 ${index + 1}`}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
