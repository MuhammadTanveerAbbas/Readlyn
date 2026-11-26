"use client";

import { useState, useEffect } from "react";
import * as fabric from "fabric";
import { X } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { FONT_FAMILIES, BODY_FONT } from "@/types/infographic";

interface BrandKitModalProps {
  open: boolean;
  onClose: () => void;
  canvas: fabric.Canvas | null;
}

export default function BrandKitModal({ open, onClose, canvas }: BrandKitModalProps) {
  const [brandName, setBrandName] = useState("My Brand");
  const [primaryColor, setPrimaryColor] = useState("#f5c518");
  const [secondaryColor, setSecondaryColor] = useState("#0f172a");
  const [accentColor, setAccentColor] = useState("#38bdf8");
  const [fontFamily, setFontFamily] = useState<string>(BODY_FONT);

  useEffect(() => {
    const saved = localStorage.getItem("readlyn_brand_kit");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.brandName) setBrandName(parsed.brandName);
        if (parsed.primaryColor) setPrimaryColor(parsed.primaryColor);
        if (parsed.secondaryColor) setSecondaryColor(parsed.secondaryColor);
        if (parsed.accentColor) setAccentColor(parsed.accentColor);
        if (parsed.fontFamily) setFontFamily(parsed.fontFamily);
      } catch {
        // ignore
      }
    }
  }, []);

  if (!open) return null;

  const saveBrandKit = () => {
    const kit = { brandName, primaryColor, secondaryColor, accentColor, fontFamily };
    localStorage.setItem("readlyn_brand_kit", JSON.stringify(kit));
    toast({
      title: "Brand kit saved",
      description: "Stored in this browser only. Nothing is uploaded.",
    });
  };

  const applyBrandToCanvas = () => {
    if (!canvas) {
      toast({
        variant: "destructive",
        title: "No canvas ready",
        description: "Open a canvas project to apply the brand memory.",
      });
      return;
    }

    const objects = canvas.getObjects();
    let updated = 0;
    objects.forEach((obj) => {
      if (obj.type === "i-text" || obj.type === "text") {
        const textObj = obj as fabric.IText;
        textObj.set("fontFamily", fontFamily);
        if (textObj.fill !== secondaryColor) {
          textObj.set("fill", primaryColor);
        }
        updated++;
      } else if (obj.type === "rect" || obj.type === "circle") {
        if (obj.fill === "#080808" || obj.fill === "var(--surface-sunken)") {
          obj.set("fill", secondaryColor);
        } else {
          obj.set("fill", primaryColor);
        }
        updated++;
      }
    });

    canvas.requestRenderAll();
    saveBrandKit();
    toast({
      title: "Brand Applied",
      description: `Updated ${updated} element(s) with ${brandName} design memory.`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--scrim)] p-4 animate-fade-in">
      <div className="relative w-full max-w-md rounded-2xl border border-[var(--line-default)] bg-[var(--surface-base)] p-6 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between border-b border-[var(--line-default)] pb-4">
          <div>
            <h3 className="font-sans text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              Brand Kit
            </h3>
            <p className="font-sans text-xs text-[var(--text-muted)]">
              Palette and typography stored in this browser.
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line-default)] text-[var(--text-body)] hover:bg-[var(--fill-strong)] hover:text-[var(--text-primary)] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-4">
          <div>
            <label className="block font-sans text-xs text-[var(--text-body)] mb-1">
              Brand Name
            </label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[var(--fill-default)] border border-[var(--line-default)] font-sans text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-sans text-[10px] text-[var(--text-body)] mb-1">
                Primary Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-8 h-8 rounded border border-[var(--line-default)] cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[10px] text-[var(--text-secondary)]">{primaryColor}</span>
              </div>
            </div>
            <div>
              <label className="block font-sans text-[10px] text-[var(--text-body)] mb-1">
                Secondary Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="w-8 h-8 rounded border border-[var(--line-default)] cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[10px] text-[var(--text-secondary)]">{secondaryColor}</span>
              </div>
            </div>
            <div>
              <label className="block font-sans text-[10px] text-[var(--text-body)] mb-1">
                Accent Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-8 h-8 rounded border border-[var(--line-default)] cursor-pointer bg-transparent"
                />
                <span className="font-mono text-[10px] text-[var(--text-secondary)]">{accentColor}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-sans text-xs text-[var(--text-body)] mb-1">
              Primary Font Family
            </label>
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[var(--fill-default)] border border-[var(--line-default)] font-sans text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
            >
              {FONT_FAMILIES.map((family) => (
                <option
                  key={family}
                  value={family}
                  className="bg-[var(--surface-base)] text-[var(--text-primary)]"
                >
                  {family}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="border-t border-[var(--line-default)] pt-4 flex justify-end gap-2">
          <button
            onClick={saveBrandKit}
            className="px-4 py-2 rounded-lg border border-[var(--line-default)] font-sans text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--fill-strong)] transition-[color,background-color,border-color,opacity,box-shadow,transform]"
          >
            Save Brand Kit
          </button>
          <button
            onClick={applyBrandToCanvas}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] font-sans text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--accent-hover)] transition-[color,background-color,border-color,opacity,box-shadow,transform]"
          >
            Apply to Canvas
          </button>
        </div>
      </div>
    </div>
  );
}
