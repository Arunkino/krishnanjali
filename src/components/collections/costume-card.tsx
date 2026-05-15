"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, Scissors, RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CostumePlaceholder } from "./costume-placeholder";
import type { Costume } from "@/lib/collections-data";
import { costumeFormFilters } from "@/lib/collections-data";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = {
  costume: Costume;
};

function formLabel(form: string) {
  return costumeFormFilters.find((f) => f.value === form)?.label ?? form;
}

export function CostumeCard({ costume }: Props) {
  const [open, setOpen] = useState(false);
  const tag = formLabel(costume.form);

  const enquireMessage = `Namaskaram, I would like to enquire about the costume — "${costume.name}" (${tag}).`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "group relative block w-full text-left bg-ivory border border-maroon-700/15",
            "hover:border-maroon-700/40 hover:shadow-[0_30px_60px_-40px_rgba(58,8,8,0.4)]",
            "transition-all duration-500",
            "overflow-hidden",
          )}
          aria-label={`View details for ${costume.name}`}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-maroon-900">
            {costume.imageSrc ? (
              <Image
                src={costume.imageSrc}
                alt={`${costume.name} — ${tag} costume`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                quality={75}
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            ) : (
              <CostumePlaceholder
                form={costume.form}
                className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
            )}

            {/* Badges */}
            <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5">
              {costume.customStitching && (
                <span className="inline-flex items-center gap-1 rounded-full bg-maroon-900/85 backdrop-blur-sm px-2.5 py-1 text-[10px] tracking-wider uppercase text-gold-200 border border-gold-400/30">
                  <Scissors className="h-3 w-3" strokeWidth={2} />
                  Custom
                </span>
              )}
              {costume.rentalAvailable && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/95 px-2.5 py-1 text-[10px] tracking-wider uppercase text-maroon-900 border border-gold-500/40">
                  <RotateCcw className="h-3 w-3" strokeWidth={2.2} />
                  Rental
                </span>
              )}
            </div>
          </div>

          <div className="p-4 sm:p-5">
            <p className="text-[10px] tracking-[0.25em] uppercase text-maroon-700/60">
              {tag}
            </p>
            <h3 className="font-display mt-2 text-lg sm:text-xl text-maroon-900 leading-tight">
              {costume.name}
            </h3>
            <p className="mt-2 text-[12.5px] sm:text-sm text-ink/65 leading-relaxed line-clamp-2">
              {costume.description}
            </p>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl bg-ivory p-0 rounded-none border-maroon-700/20">
        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-[400px] bg-maroon-900">
            {costume.imageSrc ? (
              <Image
                src={costume.imageSrc}
                alt={`${costume.name} — detailed view`}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                quality={80}
                className="object-cover"
              />
            ) : (
              <CostumePlaceholder
                form={costume.form}
                className="absolute inset-0 h-full w-full"
              />
            )}
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              {costume.customStitching && (
                <span className="inline-flex items-center gap-1 rounded-full bg-maroon-900/85 backdrop-blur-sm px-2.5 py-1 text-[10px] tracking-wider uppercase text-gold-200 border border-gold-400/30">
                  <Scissors className="h-3 w-3" strokeWidth={2} />
                  Custom
                </span>
              )}
              {costume.rentalAvailable && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/95 px-2.5 py-1 text-[10px] tracking-wider uppercase text-maroon-900 border border-gold-500/40">
                  <RotateCcw className="h-3 w-3" strokeWidth={2.2} />
                  Rental
                </span>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8 flex flex-col">
            <p className="text-[10px] tracking-[0.3em] uppercase text-maroon-700/60">
              {tag}
            </p>
            <DialogTitle className="mt-2 font-display text-2xl sm:text-3xl text-maroon-900 leading-tight">
              {costume.name}
            </DialogTitle>
            <div className="mt-3 h-px w-12 bg-gold-500/70" aria-hidden="true" />
            <DialogDescription className="mt-5 text-[14.5px] text-ink/75 leading-relaxed">
              {costume.description}
            </DialogDescription>
            <p className="mt-3 text-[14px] text-ink/65 leading-relaxed">
              {costume.details}
            </p>

            <div className="mt-auto pt-7">
              <a
                href={whatsappLink(enquireMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-maroon-900 px-6 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-gold-200 hover:bg-maroon-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
