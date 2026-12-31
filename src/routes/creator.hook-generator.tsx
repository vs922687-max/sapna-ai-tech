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
import { VIRAL_HOOK_ENGINE, briefLine, creatorTool } from "@/lib/creator-studio";

const tool = creatorTool("hook-generator");

const FAQS = [
  { q: "How many hooks do I get?", a: "20 hooks in every generation, spread across curiosity, question, problem, story, emotional, number and contrarian angles." },
  { q: "How short should a hook be?", a: "Short enough to say in 3 seconds, which means about 8-14 words. The tool keeps hooks within this limit." },
  { q: "Does it also work for long YouTube videos?", a: "Yes — choose YouTube as the platform and the hooks are written in a slightly more informative, title-friendly style." },
  { q: "How do I choose the best hook?", a: "Pick the hook where the viewer's own benefit or question is clearly visible. Testing the same video with two hooks is the best way to decide." },
];

export const Route = createFileRoute("/creator/hook-generator")({
  head: () => ({
    meta: [
      { title: "AI Hook Generator — Scroll-Stopping First 3 Seconds | Bharat AI Sathi" },
      { name: "description", content: "Generate 20 scroll-stopping video hooks in Hindi, English, Hinglish or Punjabi across curiosity, question, problem, story and emotional angles." },
      { property: "og:title", content: "AI Hook Generator — Bharat AI Sathi" },
      { property: "og:description", content: "20 ready-to-speak hooks for the first 3 seconds of your video." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/creator/hook-generator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/creator/hook-generator" }],
    scripts: [{ type: "application/ld+json", children: creatorSchema(tool, FAQS) }],
  }),
  component: HookGeneratorPage,
});

function HookGeneratorPage() {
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
        `${briefLine(project)}\n\n${VIRAL_HOOK_ENGINE}\n\nWrite 20 spoken video hooks for the first 3 seconds, grouped under these headings with a number list under each: CONTRARIAN, CURIOSITY, QUESTION, PROBLEM, STORY, EMOTIONAL, NUMBER/LIST. Lead with the strongest truthful contrarian hooks.\nRules: each hook is one sentence, speakable in 3 seconds (prefer 6-10 words; shorter for slower languages), no clickbait lies, no emoji.\nEnd with BEST 3 PICKS: for each, explain why it works for ${project.platform}, give a fast opening visual cue and an exact short final spoken phrase that loops back into that opening without repeating the whole hook.`,
        "creator",
      );
      setOutput("hooks", text);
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
          <p>A good video gets few views when the hook is weak. This tool writes 20 hooks for your topic across seven different angles — contrarian, curiosity, question, problem, story, emotional and number/list — so you can choose according to your audience's mood. Every hook can be spoken in about 3 seconds: neither too long nor false clickbait.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Enter the topic and choose the platform, language, content type and tone.</li>
            <li>Press “Generate 20 hooks” and read the hooks grouped by angle.</li>
            <li>Shortlist the hooks where the viewer's own benefit or question is clearly visible, starting with the “best 3 picks”.</li>
            <li>Copy your chosen hook into the Script Generator or Shorts Generator.</li>
          </ol>
          <p>
            <strong className="text-foreground">Example:</strong> for a video on saving mobile data, a question-angle hook might ask viewers whether one phone setting is quietly using their data — one short line that can be spoken in the first 3 seconds.
          </p>
          <p>Use the same hook as your thumbnail text in the Thumbnail Maker; this consistency improves click-through. If you are unsure, test the same video with two different hooks and keep the one viewers stay with.</p>
        </>
      }
    >
      <CreatorBrief project={project} patch={patch} fields={["topic", "platform", "language", "contentType", "tone"]} />
      <div className="mt-4">
        <Button onClick={generate} disabled={loading} className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90">
          {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1 h-4 w-4" />}
          Generate 20 hooks
        </Button>
      </div>
      <div className="mt-5">
        <OutputPanel
          value={project.outputs.hooks ?? ""}
          onChange={(v) => setOutput("hooks", v)}
          onRegenerate={generate}
          onSave={() => { save(); toast.success("Hooks saved"); }}
          loading={loading}
          filename={`hooks-${project.topic || "bharat-ai-sathi"}`}
        />
      </div>
    </CreatorShell>
  );
}
