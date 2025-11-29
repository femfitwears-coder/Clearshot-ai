import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const scrollToTools = () => {
    const toolsSection = document.getElementById("tools");
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-4xl">
        Transform Your Images with{" "}
        <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          AI-Powered
        </span>{" "}
        Precision
      </h1>
      <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
        Remove backgrounds, erase unwanted objects, and enhance your photos in seconds. Professional results, completely free for web-quality downloads.
      </p>
      <Button
        size="lg"
        className="mt-8 px-8"
        onClick={scrollToTools}
        data-testid="button-get-started"
      >
        Get Started
        <ArrowDown className="ml-2 w-4 h-4" />
      </Button>
    </section>
  );
}
