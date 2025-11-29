import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImagePreviewProps {
  src: string;
  onRemove?: () => void;
  alt?: string;
}

export function ImagePreview({ src, onRemove, alt = "Image preview" }: ImagePreviewProps) {
  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="relative rounded-xl overflow-hidden bg-muted">
        <img
          src={src}
          alt={alt}
          className="w-full h-auto max-h-[500px] object-contain"
          data-testid="image-preview"
        />
        
        {onRemove && (
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm"
            onClick={onRemove}
            data-testid="button-remove-image"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
