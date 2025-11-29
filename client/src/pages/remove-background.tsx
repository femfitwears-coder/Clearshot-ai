import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { UploadZone } from "@/components/upload-zone";
import { ImagePreview } from "@/components/image-preview";
import { ProgressIndicator } from "@/components/progress-indicator";
import { ResultsSection } from "@/components/results-section";
import { AdSlot } from "@/components/ad-slot";
import { Eraser } from "lucide-react";

type ProcessingState = "idle" | "preview" | "processing" | "complete";

export default function RemoveBackground() {
  const [state, setState] = useState<ProcessingState>("idle");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const processMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);

      setProgress(0);
      const progressInterval = setInterval(() => {
        setProgress((p) => Math.min(p + Math.random() * 15, 90));
      }, 500);

      try {
        const response = await fetch("/api/remove-bg", {
          method: "POST",
          body: formData,
        });

        clearInterval(progressInterval);
        setProgress(100);

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to process image");
        }

        const blob = await response.blob();
        return URL.createObjectURL(blob);
      } catch (error) {
        clearInterval(progressInterval);
        throw error;
      }
    },
    onSuccess: (url) => {
      setProcessedUrl(url);
      setState("complete");
    },
    onError: (error) => {
      console.error("Processing error:", error);
      setState("preview");
    },
  });

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setState("preview");
  }, []);

  const handleProcess = useCallback(() => {
    if (selectedFile) {
      setState("processing");
      processMutation.mutate(selectedFile);
    }
  }, [selectedFile, processMutation]);

  const handleReset = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setProcessedUrl(null);
    setProgress(0);
    setState("idle");
  }, [previewUrl, processedUrl]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Eraser className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold mb-4">
              Remove Background
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Instantly remove backgrounds from any photo. Perfect for product images, portraits, and creative projects.
            </p>
          </div>

          <div className="mb-12">
            {state === "idle" && (
              <UploadZone onFileSelect={handleFileSelect} />
            )}

            {state === "preview" && previewUrl && (
              <div className="space-y-6">
                <ImagePreview src={previewUrl} onRemove={handleReset} />
                <div className="flex justify-center">
                  <button
                    onClick={handleProcess}
                    className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover-elevate active-elevate-2"
                    data-testid="button-process-image"
                  >
                    Remove Background
                  </button>
                </div>
              </div>
            )}

            {state === "processing" && (
              <div className="py-12">
                <ProgressIndicator
                  progress={progress}
                  status="Removing background..."
                />
              </div>
            )}

            {state === "complete" && previewUrl && processedUrl && (
              <ResultsSection
                originalImage={previewUrl}
                processedImage={processedUrl}
                onReset={handleReset}
                toolName="remove-bg"
              />
            )}
          </div>

          <div className="flex justify-center">
            <AdSlot type="banner" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
