import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, X, AlertCircle } from "lucide-react";
import { uploadValidation } from "@shared/schema";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isProcessing?: boolean;
  disabled?: boolean;
}

export function UploadZone({ onFileSelect, isProcessing, disabled }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    if (!uploadValidation.allowedTypes.includes(file.type)) {
      return "Please upload a JPG, PNG, or WEBP image.";
    }
    if (file.size > uploadValidation.maxFileSize) {
      return "File size must be under 25MB.";
    }
    return null;
  };

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled || isProcessing) return;

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile, disabled, isProcessing]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (!disabled && !isProcessing) {
        setIsDragging(true);
      }
    },
    [disabled, isProcessing]
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
      e.target.value = "";
    },
    [handleFile]
  );

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative min-h-[300px] md:min-h-[400px] rounded-2xl border-2 border-dashed
          flex flex-col items-center justify-center p-8 transition-colors cursor-pointer
          ${
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50"
          }
          ${disabled || isProcessing ? "opacity-50 cursor-not-allowed" : ""}
        `}
        data-testid="dropzone-upload"
      >
        <input
          type="file"
          accept={uploadValidation.allowedTypes.join(",")}
          onChange={handleFileInput}
          disabled={disabled || isProcessing}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          data-testid="input-file-upload"
        />

        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
            {isDragging ? (
              <ImageIcon className="w-8 h-8 text-primary" />
            ) : (
              <Upload className="w-8 h-8 text-primary" />
            )}
          </div>

          <h3 className="text-lg font-medium mb-2">
            {isDragging ? "Drop your image here" : "Drag & drop or click to upload"}
          </h3>

          <p className="text-sm text-muted-foreground mb-6">
            Supports JPG, PNG, WEBP
          </p>

          <Button
            variant="secondary"
            disabled={disabled || isProcessing}
            className="pointer-events-none"
          >
            Browse Files
          </Button>

          <div className="mt-4 px-3 py-1.5 rounded-full bg-muted text-xs text-muted-foreground">
            JPG, PNG, WEBP - Max 25MB
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 p-4 rounded-lg bg-destructive/10 text-destructive">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{error}</p>
          <Button
            size="icon"
            variant="ghost"
            className="ml-auto shrink-0"
            onClick={() => setError(null)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
