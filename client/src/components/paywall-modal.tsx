import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crown, Check, Sparkles, Gift } from "lucide-react";
import { addCredits } from "@/lib/credits";
import { useToast } from "@/hooks/use-toast";

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  credits: number;
  onCreditsAdded?: () => void;
}

export function PaywallModal({ open, onClose, credits, onCreditsAdded }: PaywallModalProps) {
  const { toast } = useToast();

  const features = [
    "HD quality downloads (up to 4K resolution)",
    "No watermarks on any download",
    "Priority processing queue",
    "Batch processing support",
    "Commercial usage rights",
  ];

  const handleGetDemoCredits = () => {
    addCredits(5);
    onCreditsAdded?.();
    toast({
      title: "Credits Added!",
      description: "You received 5 demo credits. Try downloading in HD!",
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
            <Crown className="w-8 h-8 text-primary-foreground" />
          </div>
          <DialogTitle className="text-2xl">Unlock HD Downloads</DialogTitle>
          <DialogDescription className="text-base">
            Get the highest quality exports for your projects
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="p-4 rounded-xl bg-muted/50 text-center">
            <p className="text-sm text-muted-foreground mb-1">Your Credits</p>
            <p className="text-3xl font-semibold">{credits}</p>
          </div>

          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <Button
            className="w-full bg-gradient-to-r from-primary to-primary/80"
            data-testid="button-get-credits"
            disabled
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Get Credits (Coming Soon)
          </Button>
          
          <Button
            variant="secondary"
            className="w-full"
            onClick={handleGetDemoCredits}
            data-testid="button-demo-credits"
          >
            <Gift className="w-4 h-4 mr-2" />
            Get 5 Demo Credits
          </Button>
          
          <p className="text-xs text-center text-muted-foreground">
            Stripe payment integration coming soon
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
