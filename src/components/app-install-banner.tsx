import { useEffect, useState } from "react";
import { Download, Smartphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface InstallPrompt extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function AppInstallBanner() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [help, setHelp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const mode = window.matchMedia("(display-mode: standalone)");
    const updateMode = () => setInstalled(mode.matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstalled = () => { setInstalled(true); setPrompt(null); setHelp(false); };
    updateMode();
    mode.addEventListener("change", updateMode);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      mode.removeEventListener("change", updateMode);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!prompt) { setHelp(true); return; }
    setBusy(true);
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      setHelp(true);
    } finally {
      setPrompt(null);
      setBusy(false);
    }
  };

  if (installed || dismissed) return null;

  return (
    <>
      <div className="border-b border-primary/20 bg-background" data-testid="app-install-banner">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
          <Smartphone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-xs leading-relaxed sm:text-sm">
            <strong className="text-primary">Use it like an app.</strong>{" "}
            Add Bharat AI Sathi to your phone's Home Screen.
          </p>
          <Button size="sm" variant="outline" className="shrink-0 border-primary/40 text-primary" onClick={install} disabled={busy}>
            <Download className="mr-1 h-4 w-4" aria-hidden="true" />
            {busy ? "Opening…" : "Install app"}
          </Button>
          <button type="button" aria-label="Dismiss install banner" onClick={() => setDismissed(true)} className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground"><X className="h-4 w-4" aria-hidden="true" /></button>
        </div>
      </div>
      <Dialog open={help} onOpenChange={setHelp}>
        <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl">
          <DialogHeader>
            <DialogTitle>Install Bharat AI Sathi</DialogTitle>
            <DialogDescription>Open Bharat AI Sathi from your Home Screen like an app. An internet connection is required.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm">
            <p>The install option depends on your browser. If the app is already installed, open it from your Home Screen.</p>
            <div className="rounded-lg border border-border p-3">
              <h3 className="font-semibold">Android · Chrome</h3>
              <p className="mt-1 text-muted-foreground">Open the browser ⋮ menu → choose “Install app” or “Add to Home screen” → confirm.</p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <h3 className="font-semibold">iPhone / iPad · Safari</h3>
              <p className="mt-1 text-muted-foreground">Open the website in Safari → tap Share → “Add to Home Screen” → keep “Open as Web App” on if shown → tap “Add”.</p>
            </div>
            <p className="text-muted-foreground">On a computer, use the Chrome or Edge install icon or browser menu. If the option is not available inside WhatsApp or Instagram, open the website in your browser.</p>
            <Button asChild variant="outline" className="w-full">
              <a href="https://www.bharataisathi.com" target="_blank" rel="noopener noreferrer">Open website in browser</a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}