import { useEffect, useState } from "react";
import { Download, Smartphone } from "lucide-react";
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

  if (installed) return null;

  return (
    <>
      <div className="border-b border-primary/20 bg-background" data-testid="app-install-banner">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
          <Smartphone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-xs leading-relaxed sm:text-sm">
            <strong className="text-primary">Hun app vaang use karo!</strong>{" "}
            Bharat AI Sathi nu phone di Home Screen ’te jodo.
          </p>
          <Button size="sm" variant="outline" className="shrink-0 border-primary/40 text-primary" onClick={install} disabled={busy}>
            <Download className="mr-1 h-4 w-4" aria-hidden="true" />
            {busy ? "Opening…" : "Install app"}
          </Button>
        </div>
      </div>
      <Dialog open={help} onOpenChange={setHelp}>
        <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl">
          <DialogHeader>
            <DialogTitle>Install Bharat AI Sathi</DialogTitle>
            <DialogDescription>Phone di Home Screen ton app vaang khol sakde ho. Internet connection zaroori hai.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm">
            <p>Install da option browser de hisaab naal badalda hai. Je app pehlan install hai, Home Screen ton kholo.</p>
            <div className="rounded-lg border border-border p-3">
              <h3 className="font-semibold">Android · Chrome</h3>
              <p className="mt-1 text-muted-foreground">Browser da ⋮ menu kholo → “Install app” jaan “Add to Home screen” chuno → confirm karo.</p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <h3 className="font-semibold">iPhone / iPad · Safari</h3>
              <p className="mt-1 text-muted-foreground">Safari vich website kholo → Share dabao → “Add to Home Screen” → je “Open as Web App” dikhda hai, on rakho → “Add”.</p>
            </div>
            <p className="text-muted-foreground">Computer ’te Chrome/Edge da install icon jaan browser menu use karo. WhatsApp/Instagram de andar jaan preview vich option na mile, website nu apne browser vich kholo.</p>
            <Button asChild variant="outline" className="w-full">
              <a href="https://www.bharataisathi.com" target="_blank" rel="noopener noreferrer">Open website in browser</a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}