import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { UploadedImageItem } from "../lib/neuronIntroInjector";
import { Translations } from "../i18n/translations";

interface ImageAttachmentBarProps {
  images: UploadedImageItem[];
  onImagesChange: (images: UploadedImageItem[]) => void;
  t: Translations;
  compact?: boolean;
}

function resizeAndEncodeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) {
        reject(new Error("Empty image data"));
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        let { width, height } = img;
        if (width <= maxDim && height <= maxDim && file.size <= 400_000) {
          resolve(result);
          return;
        }
        const ratio = Math.min(maxDim / width, maxDim / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outMime =
          file.type === "image/png" && file.size <= 500_000
            ? "image/png"
            : "image/jpeg";
        resolve(canvas.toDataURL(outMime, 0.8));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageAttachmentBar({
  images,
  onImagesChange,
  t,
  compact = false,
}: ImageAttachmentBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const remainingSlots = Math.max(0, 6 - images.length);
    const chosen = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, remainingSlots);

    if (chosen.length === 0) return;

    const encoded = await Promise.all(
      chosen.map(async (file, idx) => {
        const dataUrl = await resizeAndEncodeImage(file);
        return {
          id: `img-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          name: file.name,
          mimeType: file.type || "image/jpeg",
          dataUrl,
          role: "include" as const,
        };
      })
    );

    onImagesChange([...images, ...encoded]);
  };

  const toggleRole = (id: string, role: "reference" | "include") => {
    onImagesChange(
      images.map((item) => (item.id === id ? { ...item, role } : item))
    );
  };

  const removeItem = (id: string) => {
    onImagesChange(images.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void handleFiles(e.dataTransfer.files);
        }}
        className={`rounded-xl border border-dashed transition-colors ${
          isDragging
            ? "border-violet-500 bg-violet-500/10"
            : "border-slate-300 dark:border-white/15 bg-slate-50/60 dark:bg-[#151923]/60"
        } ${compact ? "p-2.5" : "p-3"}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            void handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            {t.uploadHint}
          </p>
          <button
            type="button"
            disabled={images.length >= 6}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1B202E] hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 disabled:opacity-40 whitespace-nowrap shrink-0 transition-colors"
          >
            <ImagePlus className="w-3.5 h-3.5 text-violet-500" />
            {t.uploadImages}
          </button>
        </div>
      </div>

      {images.length > 0 && (
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-0.5">
          {images.map((img) => (
            <div
              key={img.id}
              className="flex items-center gap-2.5 p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161A25]"
            >
              <img
                src={img.dataUrl}
                alt={img.name}
                className="w-9 h-9 rounded-md object-cover shrink-0 border border-slate-200 dark:border-white/10"
              />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium text-slate-800 dark:text-slate-200 truncate">
                  {img.name}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <button
                    type="button"
                    onClick={() => toggleRole(img.id, "reference")}
                    className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors ${
                      img.role === "reference"
                        ? "bg-violet-600 text-white"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {t.roleReference}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleRole(img.id, "include")}
                    className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors ${
                      img.role === "include"
                        ? "bg-violet-600 text-white"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {t.roleInclude}
                  </button>
                </div>
              </div>
              <button
                type="button"
                aria-label={t.removeImage}
                onClick={() => removeItem(img.id)}
                className="p-1 text-slate-400 hover:text-red-500 transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
