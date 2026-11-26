"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Undo2,
  Redo2,
  Download,
  FileJson,
  Files,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize,
  MousePointer2,
  Hand,
  ArrowLeft,
  Code2,
  Palette,
  Sparkles,
  HelpCircle,
  PanelLeft,
  PanelRight,
  Bot,
} from "lucide-react";

interface ToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  zoom: number;
  toolMode: "select" | "hand";
  onToolModeChange: (mode: "select" | "hand") => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleLeftPanel?: () => void;
  onToggleRightPanel?: () => void;
  onToggleAssistant?: () => void;
  onOpenMultiExport: () => void;
  onOpenDesignTokens?: () => void;
  onOpenDevInspect?: () => void;
  onOpenBrandKit?: () => void;
  onOpenShortcuts?: () => void;
  onExportPNG: () => void;
  onExportJSON: () => void;
  onClearAll: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitToScreen: () => void;
  onSetZoom?: (zoom: number) => void;
  showBackButton?: boolean;
  onBack?: () => void;
}

export default function Toolbar({
  canUndo,
  canRedo,
  zoom,
  toolMode,
  onToolModeChange,
  onUndo,
  onRedo,
  onToggleLeftPanel,
  onToggleRightPanel,
  onToggleAssistant,
  onOpenMultiExport,
  onOpenDesignTokens,
  onOpenDevInspect,
  onOpenBrandKit,
  onOpenShortcuts,
  onExportPNG,
  onExportJSON,
  onClearAll,
  onZoomIn,
  onZoomOut,
  onFitToScreen,
  onSetZoom,
  showBackButton = true,
  onBack,
}: ToolbarProps) {
  const router = useRouter();
  const [zoomInput, setZoomInput] = useState(Math.round(zoom * 100));

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.push("/dashboard");
    }
  };

  useEffect(() => {
    setZoomInput(Math.round(zoom * 100));
  }, [zoom]);

  const handleZoomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val)) setZoomInput(val);
  };

  const handleZoomInputBlur = () => {
    const parsed = parseInt(String(zoomInput));
    if (!isNaN(parsed)) {
      const clamped = Math.min(200, Math.max(10, parsed));
      setZoomInput(clamped);
      if (onSetZoom) {
        onSetZoom(clamped / 100);
      }
    }
  };

  const buttonClasses = (disabled = false) => `
    h-7 px-2.5 flex items-center gap-1 rounded
    border border-transparent hover:border-[var(--line-default)] hover:bg-[var(--fill-default)]
    text-[11px] text-[var(--text-body)] hover:text-[var(--text-primary)]
    transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-150 cursor-pointer
    ${disabled ? "opacity-40 cursor-not-allowed" : ""}
  `;

  return (
    <div className="h-11 bg-[var(--surface-base)] border-b border-[var(--line-subtle)] px-4 flex items-center justify-between gap-2">
      {/* Left: Back + Logo + Tools */}
      <div className="flex items-center gap-2">
        {showBackButton && (
          <>
            <button
              onClick={handleBack}
              className="h-8 w-8 flex items-center justify-center rounded-lg border border-[var(--line-default)] hover:border-[var(--line-default)] bg-[var(--surface-raised)] hover:bg-[var(--surface-raised)] text-[var(--text-body)] hover:text-[var(--text-primary)] transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-200 group"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className="h-5 w-px bg-[var(--fill-default)]" />
          </>
        )}

        <div className="flex items-center gap-2">
          <img
            src="/Readlyn.png"
            alt="Readlyn"
            width={22}
            height={22}
            className="object-contain"
          />
          <h1 className="text-[13px] font-semibold text-[var(--text-primary)] tracking-[-0.01em] hidden sm:block">
            Readlyn
          </h1>
        </div>

        <div className="flex items-center gap-0.5 bg-[var(--surface-inset)] border border-[var(--line-strong)] rounded-lg p-0.5">
          <button
            onClick={() => onToolModeChange("select")}
            title="Select tool (V)"
            className={`h-7 w-8 flex items-center justify-center rounded-md transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-150 ${
              toolMode === "select"
                ? "bg-[#f5c518] text-[#111113] shadow-sm ring-1 ring-[#e0b400]"
                : "text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-overlay)]"
            }`}
          >
            <MousePointer2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onToolModeChange("hand")}
            title="Hand tool (H)"
            className={`h-7 w-8 flex items-center justify-center rounded-md transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-150 ${
              toolMode === "hand"
                ? "bg-[#111113] text-[#ffffff] shadow-sm ring-1 ring-[#111113]"
                : "text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-overlay)]"
            }`}
          >
            <Hand className="w-4 h-4" />
          </button>
        </div>

        {onToggleLeftPanel && (
          <button
            onClick={onToggleLeftPanel}
            className="h-7 w-7 flex items-center justify-center rounded border border-[var(--line-default)] hover:bg-[var(--fill-default)] text-[var(--text-body)] hover:text-[var(--text-primary)] transition-[color,background-color,border-color,opacity,box-shadow,transform] lg:hidden"
            title="Toggle prompt and layers panel"
            aria-label="Toggle prompt and layers panel"
          >
            <PanelLeft className="w-3.5 h-3.5" />
          </button>
        )}
        {onToggleRightPanel && (
          <button
            onClick={onToggleRightPanel}
            className="h-7 w-7 flex items-center justify-center rounded border border-[var(--line-default)] hover:bg-[var(--fill-default)] text-[var(--text-body)] hover:text-[var(--text-primary)] transition-[color,background-color,border-color,opacity,box-shadow,transform] lg:hidden"
            title="Toggle properties panel"
            aria-label="Toggle properties panel"
          >
            <PanelRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Center: Actions */}
      <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-hide">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={buttonClasses(!canUndo)}
          title="Undo (Cmd+Z)"
        >
          <Undo2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Undo</span>
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={buttonClasses(!canRedo)}
          title="Redo (Cmd+Shift+Z)"
        >
          <Redo2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Redo</span>
        </button>
        <div className="h-5 w-px bg-[var(--fill-default)] mx-1 hidden md:block" />

        {onOpenDevInspect && (
          <button
            onClick={onOpenDevInspect}
            className={buttonClasses()}
            title="Inspect CSS, HTML, SVG & React Component code"
          >
            <Code2 className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden lg:inline">Dev Mode</span>
          </button>
        )}

        {onOpenBrandKit && (
          <button
            onClick={onOpenBrandKit}
            className={buttonClasses()}
            title="Brand Memory & Palette Kit"
          >
            <Palette className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden lg:inline">Brand Kit</span>
          </button>
        )}

        {onOpenDesignTokens && (
          <button
            onClick={onOpenDesignTokens}
            className={buttonClasses()}
            title="W3C Design Tokens JSON"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden lg:inline">Tokens</span>
          </button>
        )}

        <button
          onClick={onOpenMultiExport}
          className={buttonClasses()}
          title="Export in multiple formats"
        >
          <Files className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">Export</span>
        </button>

        {onToggleAssistant && (
          <button
            onClick={onToggleAssistant}
            className={buttonClasses()}
            title="AI Assistant"
          >
            <Bot className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden xl:inline">Assistant</span>
          </button>
        )}

        <div className="h-5 w-px bg-[var(--fill-default)] mx-1 hidden md:block" />

        <button
          onClick={onExportPNG}
          className={buttonClasses()}
          title="Export as PNG"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">PNG</span>
        </button>
        <button
          onClick={onExportJSON}
          className={buttonClasses()}
          title="Export as JSON"
        >
          <FileJson className="w-3.5 h-3.5" />
          <span className="hidden md:inline">JSON</span>
        </button>

        {onOpenShortcuts && (
          <button
            onClick={onOpenShortcuts}
            className={buttonClasses()}
            title="Keyboard Shortcuts Reference (?)"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[var(--accent-text)]" />
          </button>
        )}

        <button
          onClick={onClearAll}
          className="h-7 px-2.5 flex items-center gap-1 rounded border border-transparent hover:border-[var(--danger)]/50 hover:bg-[var(--danger)]/[0.07] text-[11px] text-[var(--text-body)] hover:text-[var(--danger)] transition-[color,background-color,border-color,opacity,box-shadow,transform] duration-150 cursor-pointer"
          title="Clear canvas"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right: Zoom controls */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-[var(--surface-raised)] rounded-full px-2 py-1 border border-[var(--line-default)] flex-shrink-0">
          <button
            onClick={onZoomOut}
            className="p-1 hover:bg-[var(--fill-default)] rounded transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5 text-[var(--text-body)]" />
          </button>
          <input
            type="text"
            value={`${zoomInput}%`}
            onChange={handleZoomInputChange}
            onBlur={handleZoomInputBlur}
            className="w-10 h-5 text-center text-[10px] font-mono text-[var(--text-primary)] bg-transparent border-none outline-none hidden sm:block"
          />
          <button
            onClick={onZoomIn}
            className="p-1 hover:bg-[var(--fill-default)] rounded transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5 text-[var(--text-body)]" />
          </button>
          <div className="h-4 w-px bg-[var(--fill-default)] mx-0.5 hidden sm:block" />
          <button
            onClick={onFitToScreen}
            className="px-2 py-1 text-[11px] text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--fill-default)] rounded transition-colors hidden sm:flex items-center"
            title="Fit to screen"
          >
            <Maximize className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
