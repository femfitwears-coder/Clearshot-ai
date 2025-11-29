import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BeforeAfterSlider } from "./before-after-slider";
import { PaywallModal } from "./paywall-modal";
import { Download, Crown, RefreshCw } from "lucide-react";
import { getCredits, useCredit } from "@/lib/credits";

interface ResultsSectionProps {
  originalImage: string;
  processedImage: string;
  onReset: () => void;
  toolName: string;
}

export function ResultsSection({
  originalImage,
  processedImage,
  onReset,
  toolName,
}: ResultsSectionProps) {
  const [showPaywall, setShowPaywall] = useState(false);
  const [credits, setCredits] = useState(0);

  useEffect(() => {
    setCredits(getCredits());
  }, []);

  const refreshCredits = () => {
    setCredits(getCredits());
  };

  const handleDownloadWeb = () => {
    const link = document.createElement("a");
    link.href = processedImage;
    link.download = `clearshot-${toolName}-web.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadHD = () => {
    if (credits <= 0) {
      setShowPaywall(true);
    } else {
      const success = useCredit();
      if (success) {
        refreshCredits();
        const link = document.createElement("a");
        link.href = processedImage;
        link.download = `clearshot-${toolName}-hd.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setShowPaywall(true);
      }
    }
  };

  return (
    <>
      <Card className="w-full max-w-4xl mx-auto border-card-border">
        <CardContent className="p-6 md:p-8">
          <BeforeAfterSlider
            beforeImage={originalImage}
            afterImage={processedImage}
          />

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button
              className="flex-1"
              onClick={handleDownloadWeb}
              data-testid="button-download-web"
            >
              <Download className="w-4 h-4 mr-2" />
              Download (Web Quality)
            </Button>

            <Button
              variant="secondary"
              className="flex-1 bg-gradient-to-r from-primary/20 to-primary/10 border-primary/20"
              onClick={handleDownloadHD}
              data-testid="button-download-hd"
            >
              <Crown className="w-4 h-4 mr-2" />
              Download HD
              <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-primary/20 text-primary">
                {credits > 0 ? `${credits} Credits` : "Credits"}
              </span>
            </Button>
          </div>

          <div className="mt-6 flex justify-center">
            <Button
              variant="ghost"
              onClick={onReset}
              data-testid="button-process-another"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Process Another Image
            </Button>
          </div>
        </CardContent>
      </Card>

      <PaywallModal
        open={showPaywall}
        onClose={() => {
          setShowPaywall(false);
          refreshCredits();
        }}
        credits={credits}
        onCreditsAdded={refreshCredits}
      />
    </>
  );
}
