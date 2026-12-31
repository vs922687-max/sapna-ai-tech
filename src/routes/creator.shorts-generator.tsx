import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CreatorShell, creatorSchema } from "@/components/creator/creator-shell";
import { CreatorBrief } from "@/components/creator/creator-brief";
import { OutputPanel } from "@/components/creator/output-panel";
import { ShortsQuickPack } from "@/components/creator/shorts-quick-pack";
import { useCreatorProject } from "@/hooks/use-creator-project";
import { askAi } from "@/lib/ai-client";
import { VIRAL_HOOK_ENGINE, briefLine, creatorTool } from "@/lib/creator-studio";

const tool = creatorTool("shorts-generator");

const FAQS = [
  { q: "Which duration is best?", a: "For an Indian audience, 30-45 seconds is the sweet spot — with a strong hook, 60 seconds also works. The tool builds an exact timeline for the duration you choose." },
  { q: "Is the output different for Reels and Shorts?", a: "Yes. When you choose a platform, the caption length, hashtag count and call-to-action style change to suit that platform." },
  { q: "Do I also get editing instructions?", a: "Every scene includes its duration, visual, on-screen text and transition — you can follow it directly in your editor." },
  { q: "Do I get a music suggestion?", a: "Yes, the type of trending sound and where to place the beat are suggested (not the name of a specific copyrighted track)." },
];

export const Route = createFileRoute("/creator/shorts-generator")({
  head: () => ({
    meta: [
      { title: "AI Shorts & Reels Generator — 15 to 60 Second Video Packages | Bharat AI Sathi" },
      { name: "description", content: "Generate complete YouTube Shorts and Instagram Reels packages with AI: viral hook, scene timeline, on-screen text, caption, hashtags and music cues." },
      { property: "og:title", content: "AI Shorts & Reels Generator — Bharat AI Sathi" },
      { property: "og:description", content: "A complete short-video plan in one click, from viral hook to hashtags." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/creator/shorts-generator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/creator/shorts-generator" }],
    scripts: [{ type: "application/ld+json", children: creatorSchema(tool, FAQS) }],
  }),
  component: ShortsGeneratorPage,
});

function ShortsGeneratorPage() {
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
        `${briefLine(project)}\n\n${VIRAL_HOOK_ENGINE}\n\nCreate a vertical short-video package for exactly ${project.duration}.\n\nVIRAL HOOK\n- 3 truthful contrarian/expectation-breaking first-lines (max 12 words each); select the strongest as the actual 0-3s spoken line in the timeline.\n\nTIMELINE\n- Second-by-second blocks (e.g. 0-3s, 3-8s) covering the full duration with: spoken line | fast visual cue | on-screen text | cut or transition. The last block must complete the thought and flow into the first block without a hard outro.\n\nLOOP ENDING\n- Exact final spoken phrase and final visual cut matching the opening line and frame.\n\nON-SCREEN TEXT\n- One punchy overlay per block.\n\nMUSIC & SOUND\n- Type of trending sound, energy level and where the beat drop should land.\n\nCAPTION\n- ${project.platform} caption with CTA.\n\nHASHTAGS\n- One copy-paste line, right count for ${project.platform}.\n\nWHY THIS CAN WORK\n- 3 short reasons tied to this specific idea.`,
        "creator",
      );
      setOutput("shorts", text);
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
          <p>In short-form video, the first 3 seconds decide everything. This tool gives you three different hook options, a second-by-second timeline, on-screen text and music placement — all matched to the duration and platform you choose. While shooting, you do not have to keep thinking; you simply follow the plan.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Enter the topic and choose the platform, language and duration (15, 30, 45 or 60 seconds).</li>
            <li>Press “Generate shorts package” and pick the strongest of the three hook options.</li>
            <li>Shoot each timeline block in order, using the visual cue, on-screen text and transition given for it.</li>
            <li>Copy the caption and hashtags, then edit and export the clip in the Video Editor.</li>
          </ol>
          <p>
            <strong className="text-foreground">Example:</strong> for a 30-second Short on “why your phone storage fills up”, the package gives three opening lines, blocks such as 0-3s and 3-8s with what to show and say, a loop ending, and where the music beat should land.
          </p>
          <p>When the package is ready, make the cover in the Thumbnail Maker and trim the clip to 9:16 with text in the Video Editor — both tools run in your browser. Music guidance suggests the type of sound and beat placement, not a specific copyrighted track.</p>
        </>
      }
    >
      <CreatorBrief project={project} patch={patch} />
      <ShortsQuickPack topic={project.topic} />
      <div className="mt-4">
        <Button onClick={generate} disabled={loading} className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90">
          {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1 h-4 w-4" />}
          Generate shorts package
        </Button>
      </div>
      <div className="mt-5">
        <OutputPanel
          value={project.outputs.shorts ?? ""}
          onChange={(v) => setOutput("shorts", v)}
          onRegenerate={generate}
          onSave={() => { save(); toast.success("Shorts package saved"); }}
          loading={loading}
          filename={`shorts-${project.topic || "bharat-ai-sathi"}`}
          minHeight={380}
        />
      </div>
    </CreatorShell>
  );
}
