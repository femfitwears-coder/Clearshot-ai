import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ProgressIndicatorProps {
  progress?: number;
  status?: string;
}

export function ProgressIndicator({ progress = 0, status = "Processing..." }: ProgressIndicatorProps) {
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="w-12 h-12 mx-auto mb-6">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
      
      <h3 className="text-lg font-medium mb-2">{status}</h3>
      
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <p className="text-sm font-medium text-muted-foreground">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
