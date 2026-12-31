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
import { textareaCls } from "@/components/tools/ui-primitives";

const tool = creatorTool("storyboard-generator");

const FAQS = [
  { q: "How does a storyboard help?", a: "Before shooting, you know how many shots you need, how long each shot is and what to say — this greatly reduces retakes and editing time." },
  { q: "Can I paste my own script?", a: "Yes. Paste your script in the script box, or leave it empty and the AI will build scenes from the topic itself." },
  { q: "Are the instructions suitable for shooting on a mobile?", a: "Yes — camera angles, background and lighting are kept phone-friendly, so no expensive setup is needed." },
  { q: "How do I use the scenes in an editor?", a: "Download the storyboard and follow the scene durations while trimming your clip in the Video Editor." },
];

export const Route = createFileRoute("/creator/storyboard-generator")({
  head: () => ({
    meta: [
      { title: "AI Storyboard Generator — Scene by Scene Video Plan | Bharat AI Sathi" },
      { name: "description", content: "Turn a topic or script into a numbered storyboard with scene duration, visuals, voice-over lines, on-screen text and transitions for phone shooting." },
      { property: "og:title", content: "AI Storyboard Generator — Bharat AI Sathi" },
      { property: "og:description", content: "Scene-by-scene shooting plan for your next video." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/creator/storyboard-generator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/creator/storyboard-generator" }],
    scripts: [{ type: "application/ld+json", children: creatorSchema(tool, FAQS) }],
  }),
  component: StoryboardPage,
});

function StoryboardPage() {
  const { project, patch, setOutput, save } = useCreatorProject();
  const [loading, setLoading] = useState(false);
  const script = project.outputs.script ?? "";

  const generate = async () => {
    if (!project.topic.trim() && !script.trim()) {
      toast.error("Enter a topic or paste a script.");
      return;
    }
    setLoading(true);
    try {
      const text = await askAi(
        `${briefLine(project)}\n\n${script.trim() ? `Use this script as the source:\n${script}` : "No script provided — create one from the topic."}\n\n${isShortForm(project) ? `${VIRAL_HOOK_ENGINE}\nIf a source script is supplied, preserve its factual content while adapting the opening and ending for the loop; do not invent unsupported facts.` : ""}\n\nBuild a shooting storyboard for the full ${project.duration}.\nFor every scene output these labelled lines:\nSCENE n\n- Duration:\n- Shot type (phone-friendly):\n- Visual / action${isShortForm(project) ? " (fast cue/cut)" : ""}:\n- Voice-over line (exact words):\n- On-screen text:\n- Transition to next:\n\n${isShortForm(project) ? "Make the 0-3s scene a contrarian hook and the final scene's exact spoken line and cut lead seamlessly back to that opening frame.\n" : ""}End with:\nSHOT LIST\n- Bullet list of everything to film.\nPROPS & LOCATION\n- Simple, low-budget suggestions.`,
        "creator",
      );
      setOutput("storyboard", text);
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
          <p>The Storyboard Generator breaks your script into numbered scenes. Every scene comes with its duration, shot type, visual, the exact voice-over line, on-screen text and the transition to the next scene — plus a full shot list, so you can shoot all your clips in one sitting.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Enter the topic and choose the platform, language and duration.</li>
            <li>Paste your own script in the script box, or leave it empty and let the AI build scenes from the topic.</li>
            <li>Press “Generate storyboard” and check each scene's shot type, visual and voice-over line.</li>
            <li>Shoot the clips in scene order, then follow the scene durations while editing.</li>
          </ol>
          <p>
            <strong className="text-foreground">Example:</strong> a 30-second script becomes a short list of numbered scenes, each saying how long it runs, what the phone camera shows, the exact line to speak and the text to put on screen, followed by a shot list and simple props and location suggestions.
          </p>
          <p>If you saved a script in the Script Generator, it appears automatically in the script box below. Camera angles, background and lighting are kept phone-friendly, so no expensive setup is needed.</p>
        </>
      }
    >
      <CreatorBrief project={project} patch={patch} />
      <label className="mt-4 block">
        <span className="mb-1 block text-xs font-medium text-muted-foreground">
          Script (optional — a script saved in the Script Generator appears here)
        </span>
        <textarea
          value={script}
          onChange={(e) => setOutput("script", e.target.value)}
          placeholder="Paste your script here…"
          className={textareaCls()}
        />
      </label>
      <div className="mt-4">
        <Button onClick={generate} disabled={loading} className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90">
          {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1 h-4 w-4" />}
          Generate storyboard
        </Button>
      </div>
      <div className="mt-5">
        <OutputPanel
          value={project.outputs.storyboard ?? ""}
          onChange={(v) => setOutput("storyboard", v)}
          onRegenerate={generate}
          onSave={() => { save(); toast.success("Storyboard saved"); }}
          loading={loading}
          filename={`storyboard-${project.topic || "bharat-ai-sathi"}`}
          minHeight={380}
        />
      </div>
    </CreatorShell>
  );
}
