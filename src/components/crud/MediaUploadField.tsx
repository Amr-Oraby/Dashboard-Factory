import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { apiClient, ApiError } from "@/lib/apiClient";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export interface MediaUploadHashValue {
  hash: string;
  url: string;
}

interface BaseMediaUploadFieldProps {
  id?: string;
  label?: string;
  description?: string;
  accept?: string;
  disabled?: boolean;
  className?: string;
  error?: string;
  previewUrl?: string | null;
}

export interface FileMediaUploadFieldProps extends BaseMediaUploadFieldProps {
  mode?: "file";
  multiple?: boolean;
  value?: File | File[] | null;
  onChange: (value: File | File[] | null) => void;
}

export interface HashMediaUploadFieldProps extends BaseMediaUploadFieldProps {
  mode: "hash";
  uploadEndpoint?: string;
  fieldName?: string;
  value?: MediaUploadHashValue | string | null;
  onChange: (value: MediaUploadHashValue | null) => void;
}

export type MediaUploadFieldProps =
  | FileMediaUploadFieldProps
  | HashMediaUploadFieldProps;

interface PreviewItem {
  name: string;
  url: string;
  isObjectUrl: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isHashValue(value: unknown): value is MediaUploadHashValue {
  return (
    isRecord(value) &&
    typeof value.hash === "string" &&
    typeof value.url === "string"
  );
}

function extractHashResponse(
  response: unknown,
  fallbackUrl: string,
): MediaUploadHashValue {
  const root = isRecord(response) ? response : {};
  const nested = isRecord(root.data) ? root.data : root;

  const rawHash = nested.hash ?? nested.id ?? nested.file_hash ?? "";
  const rawUrl = nested.url ?? nested.path ?? nested.preview_url ?? fallbackUrl;

  const hash = typeof rawHash === "string" ? rawHash : String(rawHash);
  const url =
    typeof rawUrl === "string" && rawUrl.trim().length > 0
      ? rawUrl
      : fallbackUrl;

  if (!hash) {
    throw new Error("Upload response did not include a media hash.");
  }

  return { hash, url };
}

export function MediaUploadField(props: MediaUploadFieldProps) {
  const {
    id,
    label,
    description,
    accept = "image/*",
    disabled = false,
    className,
    error,
    previewUrl,
  } = props;

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { t } = useTranslation("common");
  const [isUploading, setIsUploading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [previews, setPreviews] = useState<PreviewItem[]>([]);

  const isMultiple = props.mode !== "hash" && Boolean(props.multiple);

  useEffect(() => {
    const objectUrls: string[] = [];

    if (props.mode === "hash") {
      if (isHashValue(props.value)) {
        setPreviews([
          {
            name: props.value.hash,
            url: props.value.url,
            isObjectUrl: false,
          },
        ]);
      } else if (typeof props.value === "string" && props.value.length > 0) {
        setPreviews(
          previewUrl
            ? [{ name: props.value, url: previewUrl, isObjectUrl: false }]
            : [],
        );
      } else if (previewUrl) {
        setPreviews([{ name: "preview", url: previewUrl, isObjectUrl: false }]);
      } else {
        setPreviews([]);
      }
    } else {
      const files = Array.isArray(props.value)
        ? props.value
        : props.value
          ? [props.value]
          : [];

      if (files.length > 0) {
        const nextPreviews = files.map((file) => {
          const objectUrl = URL.createObjectURL(file);
          objectUrls.push(objectUrl);
          return {
            name: file.name,
            url: objectUrl,
            isObjectUrl: true,
          };
        });
        setPreviews(nextPreviews);
      } else if (previewUrl) {
        setPreviews([{ name: "preview", url: previewUrl, isObjectUrl: false }]);
      } else {
        setPreviews([]);
      }
    }

    return () => {
      for (const url of objectUrls) {
        URL.revokeObjectURL(url);
      }
    };
  }, [props.mode, props.value, previewUrl]);

  const resetFileInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) {
      return;
    }

    setLocalError(null);

    if (props.mode === "hash") {
      const file = fileList[0];
      if (!file) {
        return;
      }

      const endpoint = props.uploadEndpoint ?? "/api/media/upload";
      const fieldName = props.fieldName ?? "file";
      const formData = new FormData();
      formData.append(fieldName, file);

      const fallbackUrl = URL.createObjectURL(file);
      setIsUploading(true);

      try {
        const response = await apiClient<unknown>(endpoint, {
          method: "POST",
          body: formData,
        });
        const result = extractHashResponse(response, fallbackUrl);
        if (result.url !== fallbackUrl) {
          URL.revokeObjectURL(fallbackUrl);
        }
        props.onChange(result);
        toast.success(
          t("mediaUploadSuccess", {
            defaultValue: "File uploaded successfully",
          }),
        );
      } catch (err) {
        URL.revokeObjectURL(fallbackUrl);
        const message =
          err instanceof ApiError || err instanceof Error
            ? err.message
            : t("mediaUploadError", { defaultValue: "Failed to upload file" });
        setLocalError(message);
        toast.error(message);
      } finally {
        setIsUploading(false);
        resetFileInput();
      }
      return;
    }

    const selectedFiles = Array.from(fileList);
    if (props.multiple) {
      const existing = Array.isArray(props.value) ? props.value : [];
      props.onChange([...existing, ...selectedFiles]);
    } else {
      props.onChange(selectedFiles[0] ?? null);
    }
    resetFileInput();
  };

  const handleRemove = (index?: number) => {
    setLocalError(null);
    resetFileInput();

    if (props.mode === "hash") {
      props.onChange(null);
      return;
    }

    if (props.multiple && typeof index === "number" && Array.isArray(props.value)) {
      const remaining = props.value.filter((_, idx) => idx !== index);
      props.onChange(remaining.length > 0 ? remaining : null);
      return;
    }

    props.onChange(null);
  };

  const displayError = error ?? localError;
  const hasPreviews = previews.length > 0;

  return (
    <div className={cn("space-y-2 text-start", className)}>
      {label ? (
        <Label htmlFor={inputId} className="block text-start">
          {label}
        </Label>
      ) : null}

      {description ? (
        <p className="text-xs text-muted-foreground text-start">
          {description}
        </p>
      ) : null}

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={isMultiple}
        disabled={disabled || isUploading}
        onChange={handleFileChange}
        className="sr-only"
      />

      <div
        className={cn(
          "rounded-lg border border-dashed border-border bg-card p-4 transition-colors",
          displayError ? "border-destructive" : "hover:border-primary/50",
        )}
      >
        {hasPreviews ? (
          <div className="space-y-3">
            <div
              className={cn(
                "grid gap-3",
                isMultiple ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1",
              )}
            >
              {previews.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="group relative overflow-hidden rounded-md border border-border bg-muted/30"
                >
                  <img
                    src={item.url}
                    alt={item.name}
                    className="h-40 w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-2 border-t border-border bg-card px-2.5 py-1.5">
                    <span className="truncate text-xs text-muted-foreground">
                      {item.name}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={disabled || isUploading}
                      onClick={() => handleRemove(isMultiple ? idx : undefined)}
                      className="h-7 px-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
                      aria-label={t("remove", { defaultValue: "Remove" })}
                    >
                      <Trash2 className="h-3.5 w-3.5 me-1" />
                      <span className="text-xs">
                        {t("remove", { defaultValue: "Remove" })}
                      </span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled || isUploading}
                onClick={() => inputRef.current?.click()}
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 me-2 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4 me-2" />
                )}
                {isUploading
                  ? t("uploading", { defaultValue: "Uploading..." })
                  : isMultiple
                    ? t("addMoreFiles", { defaultValue: "Add more" })
                    : t("replaceFile", { defaultValue: "Replace" })}
              </Button>

              {isMultiple ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={disabled || isUploading}
                  onClick={() => handleRemove()}
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4 me-2" />
                  {t("clearAll", { defaultValue: "Clear all" })}
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled || isUploading}
            onClick={() => inputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-2 py-6 text-center disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploading ? (
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            ) : (
              <ImagePlus className="h-8 w-8 text-muted-foreground" />
            )}
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                {isUploading
                  ? t("uploading", { defaultValue: "Uploading..." })
                  : t("selectMedia", { defaultValue: "Click to upload media" })}
              </p>
              <p className="text-xs text-muted-foreground">
                {accept === "image/*"
                  ? t("supportedImages", {
                      defaultValue: "PNG, JPG, WEBP up to server limit",
                    })
                  : accept}
              </p>
            </div>
          </button>
        )}
      </div>

      {displayError ? (
        <p className="text-xs font-medium text-destructive text-start">
          {displayError}
        </p>
      ) : null}
    </div>
  );
}
