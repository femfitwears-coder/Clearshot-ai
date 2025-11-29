import { Link } from "wouter";
import { Sparkles, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">ClearShot AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional image processing powered by AI. Remove backgrounds, erase objects, and enhance your photos in seconds.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Tools</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/remove-background" data-testid="link-footer-remove-bg">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Remove Background
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/remove-object" data-testid="link-footer-remove-object">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Remove Object
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/enhance" data-testid="link-footer-enhance">
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Enhance Photo
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <span className="text-sm text-muted-foreground">Privacy Policy</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">Terms of Service</span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Images auto-deleted after 24 hours
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            2024 ClearShot AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
