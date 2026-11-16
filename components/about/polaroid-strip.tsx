"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useSyncExternalStore, type ReactNode } from "react";

import { DottedPattern } from "@/components/ui/dotted-pattern";

type Polaroid = {
  id: string;
  rotate: number;
  image?: string;
  alt?: string;
};

const PHOTOS: Polaroid[] = [
  {
    id: "a",
    rotate: -8,
    image: "/abiskar.jpg",
    alt: "Abiskar coding at developer workstation",
  },
  {
    id: "b",
    rotate: 6,
    image: "/polaroid_setup.jpg",
    alt: "Dual monitor workspace setup",
  },
  {
    id: "c",
    rotate: -4,
    image: "/polaroid_coffee.jpg",
    alt: "Laptop coding session and architecture notebook",
  },
  {
    id: "d",
    rotate: 7,
    image: "/abiskar_wave.jpg",
    alt: "Abiskar waving friendly greeting",
  },
  {
    id: "e",
    rotate: -6,
    image: "/polaroid_night.jpg",
    alt: "Late night coding session overlooking city",
  },
  {
    id: "f",
    rotate: 5,
    image: "/polaroid_books.jpg",
    alt: "Tech bookshelf with programming books",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function PolaroidCard({
  photo,
  index,
}: {
  photo: Polaroid;
  index: number;
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });
  const tx = useTransform(sx, (v) => `${v}px`);
  const ty = useTransform(sy, (v) => `${v}px`);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const max = 18;
    const k = 0.25;
    mx.set(Math.max(-max, Math.min(max, dx * k)));
    my.set(Math.max(-max, Math.min(max, dy * k)));
  };

  const handleLeave = (): void => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: -120, filter: "blur(18px)", rotate: photo.rotate }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", rotate: photo.rotate }}
      transition={{
        duration: 0.9,
        delay: 0.05 + index * 0.08,
        ease: EASE,
      }}
      style={{
        x: tx,
        y: ty,
        rotate: photo.rotate,
      }}
      className="relative aspect-[3/4] w-[clamp(6rem,11vw,9rem)] shrink-0 overflow-hidden rounded-2xl border-6 border-neutral-300/40 bg-white p-1.5 shadow-md dark:border-white/15 dark:bg-neutral-900"
    >
      {photo.image ? (
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <Image
            src={photo.image}
            alt={photo.alt ?? "Polaroid snapshot"}
            fill
            sizes="(min-width: 640px) 144px, 96px"
            className="object-cover"
            priority={index < 3}
          />
        </div>
      ) : (
        <DottedPattern className="relative h-full w-full overflow-hidden rounded-xl" />
      )}
    </motion.div>
  );
}

export function PolaroidStrip(): ReactNode {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) {
    return <div aria-hidden="true" className="h-[clamp(8rem,15vw,12rem)] w-full" />;
  }

  return (
    <div className="flex flex-wrap w-full items-start justify-center gap-1 px-4 sm:gap-1.5 sm:px-8">
      {PHOTOS.map((photo, i) => (
        <PolaroidCard key={photo.id} photo={photo} index={i} />
      ))}
    </div>
  );
}
