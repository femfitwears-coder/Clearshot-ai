import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ToolCards } from "@/components/tool-card";
import { AdSlot } from "@/components/ad-slot";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ToolCards />
        
        <section className="py-8 px-4 md:px-6">
          <div className="max-w-7xl mx-auto flex justify-center">
            <AdSlot type="banner" />
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              See What's Possible
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              Transform your images with professional-quality results. Perfect for e-commerce, social media, and creative projects.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Portrait</span>
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Product</span>
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Landscape</span>
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Pet Photo</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
