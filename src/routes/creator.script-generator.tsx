import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CreatorShell, creatorSchema } from "@/components/creator/creator-shell";
import { CreatorBrief } from "@/components/creator/creator-brief";
import { OutputPanel } from "@/components/creator/output-panel";
import { useCreatorProject } from "@/hooks/use-creator-project";
import { askAi } from "@/lib/ai-client";
import { VIRAL_HOOK_ENGINE, briefLine, creatorTool, isShortForm } from "@/lib/creator-studio";

const tool = creatorTool("script-generator");

const FAQS = [
  { q: "How long is the script?", a: "It follows the duration you choose — short and tight for 30 seconds, and a longer chapter-wise script for 10 minutes." },
  { q: "Do I get timestamps?", a: "Yes, every section has a timestamp such as [0-5s], which makes shooting and editing easier." },
  { q: "What does a Hinglish script look like?", a: "A Hindi-English mix in Roman script — the way creators actually speak in videos, and easy to read." },
  { q: "How do I turn the script into scenes?", a: "Save the script and open the Storyboard Generator — the same script becomes a scene-by-scene shooting plan." },
];

export const Route = createFileRoute("/creator/script-generator")({
  head: () => ({
    meta: [
      { title: "AI Video Script Generator (Hindi, Hinglish, Punjabi) | Bharat AI Sathi" },
      { name: "description", content: "Free AI script generator for YouTube, Shorts and Reels with timestamps, hook, body and CTA in Hindi, English, Hinglish or Punjabi." },
      { property: "og:title", content: "AI Video Script Generator — Bharat AI Sathi" },
      { property: "og:description", content: "Timestamped, ready-to-shoot video scripts in your language." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/creator/script-generator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/creator/script-generator" }],
    scripts: [{ type: "application/ld+json", children: creatorSchema(tool, FAQS) }],
  }),
  component: ScriptGeneratorPage,
});

function ScriptGeneratorPage() {
  const { project, patch, setOutput, save } = useCreatorProject();
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!project.topic.trim()) {
      toast.error("Please enter a topic first.");
      return;
    }
    setLoading(true);
    try {
      const text = await askAi(
        `${briefLine(project)}\n\n${isShortForm(project) ? VIRAL_HOOK_ENGINE : ""}\n\nWrite a complete spoken video script.\n\nHOOK\n- First 3 seconds, exact words${isShortForm(project) ? "; make it a truthful contrarian hook" : ""}.\n\nSCRIPT\n- Timestamped blocks like [0-5s], [5-15s] covering the whole ${project.duration}.\n- Only spoken words plus short (visual: ...) notes${isShortForm(project) ? "; include a fast visual cue/cut in every block" : ""}.\n- Keep sentences short enough to say out loud comfortably.\n\nCTA\n- ${isShortForm(project) ? "A brief natural CTA before the last line, without interrupting the loop" : "One natural closing line asking for follow/save/share"}.\n${isShortForm(project) ? "\nLOOP ENDING\n- Exact final spoken phrase and final visual cut that lead naturally into the first spoken line and opening frame.\n" : ""}\nRETENTION TIPS\n- 3 specific tips for THIS script (pattern interrupts, where to add text, where to cut).`,
        "creator",
      );
      setOutput("script", text);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Generation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <CreatorShell
      tool={tool}
      faqs={FAQS}
      intro={
        <>
          <p>The Script Generator turns your topic into a script you can speak on camera. The AI controls the word count according to the duration you choose, so 10 minutes of content is not squeezed into a 30-second reel. Every block carries a timestamp, with short visual notes in between, so there is no confusion while shooting.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Enter the topic and choose the platform, language, duration, content type and tone.</li>
            <li>Press “Generate script” and read the hook, timestamped script, call to action and retention tips.</li>
            <li>Edit any line in the output box so it sounds like your own way of speaking.</li>
            <li>Press “Save to project” so the same script is available in the other Creator Studio tools.</li>
          </ol>
          <p>
            <strong className="text-foreground">Example:</strong> for a 30-second reel on “three phone settings to check first”, you get a [0-3s] hook line, short timestamped blocks with visual notes, and a closing call to action that fits the duration.
          </p>
          <p>Once you like the script, save it to your project — you can then hear it in the Voice-over Studio, turn it into scenes with the Storyboard Generator, and take captions from the subtitle tool. Check facts and numbers yourself before recording.</p>
        </>
      }
    >
      <CreatorBrief project={project} patch={patch} />
      <div className="mt-4">
        <Button onClick={generate} disabled={loading} className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90">
          {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1 h-4 w-4" />}
          Generate script
        </Button>
      </div>
      <div className="mt-5">
        <OutputPanel
          value={project.outputs.script ?? ""}
          onChange={(v) => setOutput("script", v)}
          onRegenerate={generate}
          onSave={() => { save(); toast.success("Script saved"); }}
          loading={loading}
          filename={`script-${project.topic || "bharat-ai-sathi"}`}
          minHeight={380}
        />
      </div>
    </CreatorShell>
  );
}
