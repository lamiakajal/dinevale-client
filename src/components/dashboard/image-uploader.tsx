"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/upload";

type ImageUploaderProps = {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  label: string;
};

export function ImageUploader({ value, onChange, max = 1, label }: ImageUploaderProps) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const room = max - value.length;
    if (room <= 0) {
      toast.error(`You can add up to ${max} ${max === 1 ? "image" : "images"}`);
      return;
    }

    setUploading(true);
    const urls: string[] = [];

    for (const file of Array.from(files).slice(0, room)) {
      try {
        urls.push(await uploadImage(file));
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "The image could not be uploaded");
      }
    }

    setUploading(false);
    if (urls.length > 0) onChange([...value, ...urls]);
    if (input.current) input.current.value = "";
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">{label}</p>

      {value.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {value.map((url) => (
            <li key={url} className="relative size-24 overflow-hidden rounded-xl border">
              <Image src={url} alt="" fill unoptimized sizes="96px" className="object-cover" />
              <button
                type="button"
                aria-label="Remove image"
                onClick={() => onChange(value.filter((item) => item !== url))}
                className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-black/70 text-white"
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {value.length < max && (
        <>
          <input
            ref={input}
            type="file"
            accept="image/*"
            multiple={max > 1}
            className="sr-only"
            aria-label={label}
            onChange={(event) => handleFiles(event.target.files)}
          />
          <Button type="button" variant="outline" disabled={uploading} onClick={() => input.current?.click()}>
            <ImagePlus />
            {uploading ? "Uploading..." : max > 1 ? "Add images" : "Add image"}
          </Button>
        </>
      )}
    </div>
  );
}
