import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CreatorShell, creatorSchema } from "@/components/creator/creator-shell";
import { CreatorBrief } from "@/components/creator/creator-brief";
import { OutputPanel } from "@/components/creator/output-panel";
import { useCreatorProject } from "@/hooks/use-creator-project";
import { askAi } from "@/lib/ai-client";
import { VIRAL_HOOK_ENGINE, briefLine, creatorTool, isShortForm } from "@/lib/creator-studio";

const tool = creatorTool("content-generator");

const FAQS = [
  { q: "What do I get in one generation?", a: "The hook, the full script, a scene-by-scene breakdown, the voice-over script, on-screen text, caption, title, description, hashtags and thumbnail text — all in a single generation." },
  { q: "Can I edit the output?", a: "Yes, the output box is editable. After editing, you can copy it, download it or save it to your project." },
  { q: "Is sign-in required?", a: "Sign-in is required for AI generation because every request has an AI cost. The thumbnail maker and video editor work without login." },
  { q: "Is AI content always correct?", a: "No — the AI gives you a draft. Verify numbers, dates, scheme details and claims before publishing." },
];

export const Route = createFileRoute("/creator/content-generator")({
  head: () => ({
    meta: [
      { title: "AI Content Generator — Full Video Package in One Click | Bharat AI Sathi" },
      {
        name: "description",
        content:
          "Generate a complete video package with AI: hook, script, scene breakdown, voice-over, captions, title, description, hashtags and thumbnail text in Hindi, English, Hinglish or Punjabi.",
      },
      { property: "og:title", content: "AI Content Generator — Bharat AI Sathi Creator Studio" },
      {
        property: "og:description",
        content: "Write one topic and generate a complete video package with AI, from hook to hashtags.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/creator/content-generator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/creator/content-generator" }],
    scripts: [{ type: "application/ld+json", children: creatorSchema(tool, FAQS) }],
  }),
  component: ContentGeneratorPage,
});

function ContentGeneratorPage() {
  const { project, patch, setOutput, save } = useCreatorProject();
  const [loading, setLoading] = useState(false);
  const [streamedOutput, setStreamedOutput] = useState("");
  const activeRequest = useRef<AbortController | null>(null);
  const out = project.outputs.package ?? "";

  useEffect(() => () => activeRequest.current?.abort(), []);

  const generate = async () => {
    if (loading) return;
    if (!project.topic.trim()) {
      toast.error("Please enter a topic first.");
      return;
    }
    const controller = new AbortController();
    activeRequest.current?.abort();
    activeRequest.current = controller;
    setStreamedOutput("");
    setLoading(true);
    try {
      const text = await askAi(
        `${briefLine(project)}\n\n${isShortForm(project) ? VIRAL_HOOK_ENGINE : ""}\n\nCreate one complete, ready-to-record content package. Write every spoken line in ${project.language}; keep technical names unchanged when translation would be misleading. Match ${project.duration} at a natural Indian speaking pace. Never invent statistics, dates, prices, scheme rules, guarantees, or sources; mark uncertain factual claims as [VERIFY BEFORE PUBLISHING]. Do not stop early or omit a section.\n\nUse EXACTLY these headings in this order:\n\nHOOK\n- Exact first spoken line, max 14 words${isShortForm(project) ? "; truthful contrarian opening within 3 seconds" : "; specific and relevant"}.\n\nFULL SCRIPT\n- Complete spoken script with continuous timestamps such as [0-3s].\n- Keep the word count realistic; no filler or repeated paragraphs.${isShortForm(project) ? "\n- Put the CTA before the final loop-back line." : ""}\n\nSCENE BREAKDOWN\n- Number every scene. Use exactly: TIME | VISUAL | VOICE-OVER | ON-SCREEN TEXT | TRANSITION.\n- Visuals must be concrete, phone-friendly and directly related to the spoken line.${isShortForm(project) ? "\n- Include a visible change in every scene and a final-to-first-frame transition." : ""}\n\nVOICE-OVER SCRIPT\n- Narration-only copy matching FULL SCRIPT; remove timestamps and directions.${isShortForm(project) ? " Keep the same opening hook and final loop line." : ""}\n\nON-SCREEN TEXT\n- Numbered short overlay line for every scene.\n\nCAPTION\n- One platform-ready caption with a natural CTA; no unsupported claims.\n\nTITLE\n- 3 distinct keyword-front-loaded options within normal ${project.platform} limits.\n\nDESCRIPTION\n- Searchable description. The first line must work as the visible preview; include relevant Hindi and English search terms naturally, then one CTA.\n\nHASHTAGS\n- One copy-ready line with an appropriate mix of broad, niche and India-relevant hashtags; no unrelated trending tags.\n\nTHUMBNAIL TEXT\n- 3 distinct options, maximum 4 words each, readable and truthful.\n\nFINAL QUALITY CHECK\n- Confirm all 10 sections are present, timestamps cover ${project.duration}, scene count matches overlays, language is ${project.language}, and uncertain factual claims are marked [VERIFY BEFORE PUBLISHING].`,
        "creator",
        { signal: controller.signal, onProgress: setStreamedOutput },
      );
      setOutput("package", text);
      setStreamedOutput("");
      toast.success("Your complete content package is ready.");
    } catch (e) {
      setStreamedOutput("");
      if (!(e instanceof DOMException && e.name === "AbortError")) toast.error(e instanceof Error ? e.message : "Generation failed — please try again.");
    } finally {
      if (activeRequest.current === controller) { activeRequest.current = null; setLoading(false); }
    }
  };

  return (
    <CreatorShell
      tool={tool}
      faqs={FAQS}
      intro={
        <>
          <p>The AI Content Generator turns one topic into a complete, ready-to-record video package: the opening hook, the full timestamped script, a scene-by-scene breakdown, the voice-over script, on-screen text, caption, title options, description, hashtags and thumbnail text. The same brief is reused by the other Creator Studio tools (Shorts Generator, Storyboard and Voice-over), so you do not have to enter the details again.</p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Enter your topic and choose the platform, language, duration, content type and tone.</li>
            <li>Press “Generate package” once and wait for the full package to appear.</li>
            <li>Read every section and edit the output box — remove lines or rewrite them in your own words.</li>
            <li>Copy, download or save the result to your project, then use the script in the Voice-over Studio or Storyboard Generator.</li>
          </ol>
          <p>
            <strong className="text-foreground">Example:</strong> for the topic “how to save mobile data”, a 30-second package gives you a first-3-seconds hook, a timestamped script, one visual and on-screen line per scene, plus three title options and a hashtag line ready to paste.
          </p>
          <p>The output box is editable, and after saving you can return to it any time from the “Your projects” list. AI output is a draft: verify numbers, dates, scheme details and claims before publishing, and sign-in is required for AI generation.</p>
        </>
      }
    >
      <CreatorBrief project={project} patch={patch} />
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          onClick={generate}
          disabled={loading}
          className="bg-gradient-to-r from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90"
        >
          {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Sparkles className="mr-1 h-4 w-4" />}
          Generate package
        </Button>
      </div>
      <div className="mt-5">
        <OutputPanel
          value={streamedOutput || out}
          onChange={(v) => setOutput("package", v)}
          onRegenerate={generate}
          onSave={() => {
            save();
            toast.success("Project saved");
          }}
          loading={loading}
          filename={`content-package-${project.topic || "bharat-ai-sathi"}`}
          minHeight={420}
        />
      </div>
    </CreatorShell>
  );
}
