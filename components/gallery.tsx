"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export default function Gallery({
  images,
  caption,
  portrait,
}: {
  images: string[][];
  caption: string;
  portrait: boolean;
}) {
  const [current, set] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const [file, description] = images[current];
  function step(by: number) {
    set((index) => (index + by + images.length) % images.length);
  }
  const picture = (
    <Image
      src={"/gallery/" + file + ".webp"}
      alt={description}
      width={portrait ? 800 : 1280}
      height={portrait ? 1700 : 820}
      unoptimized
    />
  );
  const navigation = (
    <div className="gallery-nav">
      <button aria-label="Previous image" onClick={() => step(-1)}>
        <ChevronLeft />
      </button>
      <span>
        {current + 1} / {images.length}
      </span>
      <button aria-label="Next image" onClick={() => step(1)}>
        <ChevronRight />
      </button>
    </div>
  );
  return (
    <figure
      className={"gallery" + (portrait ? " portrait" : "")}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <button
        className="stage"
        aria-label={"Expand image — " + description}
        onClick={() => modal.current?.showModal()}
      >
        {picture}
        <Expand />
      </button>
      <div className="strip">
        <div className="thumbs">
          {images.map(([name, alt], i) => (
            <button
              key={name}
              aria-label={alt}
              aria-pressed={i === current}
              onClick={() => set(i)}
            >
              <Image
                src={"/gallery/" + name + ".webp"}
                width={96}
                height={62}
                alt=""
              />
            </button>
          ))}
        </div>
        {navigation}
      </div>
      <figcaption aria-live="polite">
        {description}
        <small>{caption}</small>
      </figcaption>
      <dialog
        className="viewer"
        aria-label="Project images"
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button
          aria-label="Close gallery"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        {picture}
        {navigation}
        <div aria-live="polite">{description}</div>
      </dialog>
    </figure>
  );
}
