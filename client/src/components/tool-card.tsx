import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eraser, Wand2, Sparkles, LucideIcon } from "lucide-react";
import type { ToolType } from "@shared/schema";

interface ToolCardProps {
  type: ToolType;
  title: string;
  description: string;
  href: string;
}

const toolIcons: Record<ToolType, LucideIcon> = {
  "remove-bg": Eraser,
  "remove-object": Wand2,
  "enhance": Sparkles,
};

export function ToolCard({ type, title, description, href }: ToolCardProps) {
  const Icon = toolIcons[type];

  return (
    <Card className="group hover-elevate overflow-visible border-card-border">
      <CardContent className="p-8">
        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-4 text-muted-foreground leading-relaxed">{description}</p>
        <Link href={href}>
          <Button className="mt-6 w-full" data-testid={`button-try-${type}`}>
            Try Now
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export function ToolCards() {
  const tools: ToolCardProps[] = [
    {
      type: "remove-bg",
      title: "Remove Background",
      description: "Instantly remove backgrounds from any photo. Perfect for product images, portraits, and creative projects.",
      href: "/remove-background",
    },
    {
      type: "remove-object",
      title: "Remove Object",
      description: "Erase unwanted elements from your photos with AI precision. Remove people, objects, or imperfections seamlessly.",
      href: "/remove-object",
    },
    {
      type: "enhance",
      title: "Enhance Photo",
      description: "Boost image quality with AI enhancement. Improve lighting, sharpness, and colors for stunning results.",
      href: "/enhance",
    },
  ];

  return (
    <section id="tools" className="py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">
          Powerful Image Tools
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Choose a tool to get started. Free web-quality downloads for everyone.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {tools.map((tool) => (
            <ToolCard key={tool.type} {...tool} />
          ))}
        </div>
      </div>
    </section>
  );
}
