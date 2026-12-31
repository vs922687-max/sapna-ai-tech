import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mic,
  PlaySquare,
  Sparkles,
  Square,
  Upload,
  Youtube,
} from "lucide-react";
import { toast } from "sonner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { generateShorts } from "@/lib/shorts-agent.functions";
import { getYoutubeClientId } from "@/lib/youtube-client.functions";
import { supabase } from "@/integrations/supabase/client";
import { YOUTUBE_READ_SCOPE, YOUTUBE_UPLOAD_SCOPE, googleAccounts, type GoogleTokenClient, type GoogleTokenResponse } from "@/lib/youtube-connect";
import { drawShortsPreview, exportShortsVideo, type CharacterStyle } from "@/lib/shorts-video-export";
import { uploadYoutubeVideo } from "@/lib/youtube-upload";

const languages = ["Hindi", "Punjabi", "English"] as const;
type Language = (typeof languages)[number];

type ShortsResult = {
  script: string;
  title: string;
  description: string;
  tags: string[];
  hashtags: string[];
};

const emptyResult: ShortsResult = {
  script: "",
  title: "",
  description: "",
  tags: [],
  hashtags: [],
};

export const Route = createFileRoute("/shorts-agent")({
  head: () => ({
    meta: [
      { title: "YouTube Shorts Agent — Bharat AI Sathi" },
      {
        name: "description",
        content: "Generate a YouTube Shorts video script, title, description, tags, and hashtags in Hindi, Punjabi, or English.",
      },
      { property: "og:title", content: "YouTube Shorts Agent — Bharat AI Sathi" },
      {
        property: "og:description",
        content: "Create a complete, ready-to-record YouTube Shorts content package with AI.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.bharataisathi.com/shorts-agent" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/shorts-agent" }],
  }),
  component: ShortsAgentPage,
});

function ResultBox({
  title,
  icon: Icon,
  value,
  placeholder,
  onChange,
}: {
  title: string;
  icon: typeof PlaySquare;
  value: string;
  placeholder: string;
  onChange?: (value: string) => void;
}) {
  const copy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    toast.success(`${title} copied`);
  };

  return (
    <section className="flex min-h-[260px] flex-col rounded-lg border border-border/70 bg-card/70 p-5 shadow-elegant">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-royal/15 text-royal">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-base font-semibold">{title}</h2>
        </div>
        <Button variant="ghost" size="icon" disabled={!value} onClick={copy} aria-label={`Copy ${title}`} title={`Copy ${title}`}>
          <Copy className="h-4 w-4" />
        </Button>
      </div>
      <Textarea
        readOnly={!onChange}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        value={value}
        placeholder={placeholder}
        aria-label={title}
        className="min-h-[180px] flex-1 resize-none border-border/60 bg-background/35 leading-relaxed"
      />
    </section>
  );
}

function ShortsAgentPage() {
  const runGeneration = useServerFn(generateShorts);
  const loadYoutubeClientId = useServerFn(getYoutubeClientId);
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState<Language>("Hindi");
  const [result, setResult] = useState<ShortsResult>(emptyResult);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [channel, setChannel] = useState<{ id: string; title: string } | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const [youtubeClientId, setYoutubeClientId] = useState<string | null>(null);
  const [youtubeConfigError, setYoutubeConfigError] = useState(false);
  const [style, setStyle] = useState<CharacterStyle>("sathi");
  const [recording, setRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null);
  const [recordingUrl, setRecordingUrl] = useState("");
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [video, setVideo] = useState<Blob | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoBusy, setVideoBusy] = useState(false);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [publishTitle, setPublishTitle] = useState("");
  const [publishDescription, setPublishDescription] = useState("");
  const [publishTags, setPublishTags] = useState("");
  const [privacy, setPrivacy] = useState<"private" | "unlisted" | "public">("private");
  const [madeForKids, setMadeForKids] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const recordingStream = useRef<MediaStream | null>(null);
  const recorderStartedAt = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const uploadToken = useRef<string | null>(null);
  const tokenClient = useRef<GoogleTokenClient | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !result.script) return;
    let frame = 0;
    const started = performance.now();
    const tick = () => {
      drawShortsPreview(canvas, result.script, result.title || topic, style, ((performance.now() - started) / 1000) % 30, 30);
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [result.script, result.title, topic, style]);

  useEffect(() => {
    return () => {
      mediaRecorder.current?.stop();
      recordingStream.current?.getTracks().forEach((track) => track.stop());
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  useEffect(() => () => { if (recordingUrl) URL.revokeObjectURL(recordingUrl); if (videoUrl) URL.revokeObjectURL(videoUrl); }, [recordingUrl, videoUrl]);

  const resetVideo = () => {
    setRecordedAudio(null); setRecordingUrl(""); setVideo(null); setVideoUrl(""); setUploadedUrl("");
  };

  const freeScript = () => {
    const clean = topic.trim();
    if (!clean) { toast.error("Please enter a topic first."); return; }
    if (language !== "Hindi") { toast.error("The free animated flow is currently available in Hindi. Please choose Hindi."); return; }
    const script = `शायद ${clean} के बारे में आपने जो सुना, वो पूरी कहानी नहीं है। [विज़ुअल: तुरंत विषय से जुड़ी तस्वीर, तेज कट] असली बात जानने के लिए पहले भरोसेमंद स्रोत देखें। [विज़ुअल: स्रोत की झलक, तेज कट] फिर एक छोटा कदम तय करें और नतीजा खुद परखें। [विज़ुअल: पहले और बाद का दृश्य] अपना अनुभव कमेंट में बताएँ। [विज़ुअल: शुरुआती तस्वीर पर वापस कट] क्योंकि ${clean} के बारे में…`;
    const title = `${clean} | आसान हिंदी में #Shorts`.slice(0, 100);
    const next = { script, title, description: `${clean} पर संक्षिप्त जानकारी। कृपया महत्वपूर्ण जानकारी स्वतंत्र रूप से जाँचें। #Shorts #BharatAISathi`, tags: [clean, "Hindi shorts", "Bharat AI Sathi"], hashtags: ["#Shorts", "#Hindi", "#BharatAISathi"] };
    resetVideo(); setResult(next); setSaved(false);
    setPublishTitle(next.title); setPublishDescription(next.description); setPublishTags(next.tags.join(", "));
    toast.info("This is a free starter template. Edit the script for your topic before recording.");
  };

  const stopRecording = () => { if (mediaRecorder.current?.state === "recording") mediaRecorder.current.stop(); };

  const startRecording = async () => {
    if (!result.script) { toast.error("Please create a script first."); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { toast.error("Microphone recording is not available in this browser."); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordingStream.current = stream;
      const recorder = new MediaRecorder(stream);
      mediaRecorder.current = recorder;
      const chunks: Blob[] = [];
      recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
      recorder.onerror = () => { stopRecording(); toast.error("Recording failed. Please try again."); };
      recorder.onstop = () => {
        if (timer.current) clearInterval(timer.current);
        stream.getTracks().forEach((track) => track.stop());
        recordingStream.current = null;
        setRecording(false);
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (blob.size) { setRecordedAudio(blob); setRecordingUrl(URL.createObjectURL(blob)); setVideo(null); setVideoUrl(""); }
      };
      recorder.start(); setRecording(true); setRecordingSeconds(0);
      recorderStartedAt.current = Date.now();
      timer.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - recorderStartedAt.current) / 1000);
        setRecordingSeconds(elapsed);
        if (elapsed >= 59) stopRecording();
      }, 250);
    } catch { toast.error("Please allow microphone permission, then try again."); }
  };

  const makeMp4 = async () => {
    if (!recordedAudio) return;
    setVideoBusy(true); setVideoProgress(0);
    try {
      const context = new AudioContext();
      let decoded: AudioBuffer;
      try { decoded = await context.decodeAudioData(await recordedAudio.arrayBuffer()); }
      finally { await context.close(); }
      const blob = await exportShortsVideo(decoded, result.script, result.title, style, setVideoProgress);
      setVideo(blob); setVideoUrl(URL.createObjectURL(blob)); setUploadedUrl("");
      toast.success("Your 9:16 MP4 is ready. Preview it, then download or upload it.");
    } catch (error) { toast.error(error instanceof Error ? error.message : "The MP4 could not be created."); }
    finally { setVideoBusy(false); }
  };

  const downloadMp4 = () => {
    if (!video) return;
    const link = document.createElement("a"); link.href = URL.createObjectURL(video); link.download = "bharat-ai-sathi-short.mp4";
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data }) => { if (active) setSignedIn(Boolean(data.user)); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setSignedIn(Boolean(session?.user));
      if (!session) {
        uploadToken.current = null;
        setChannel(null);
      }
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    let active = true;
    const onGoogleLoaded = () => { if (active) setGoogleReady(Boolean(googleAccounts()?.oauth2)); };
    void loadYoutubeClientId().then((id) => {
      if (active) setYoutubeClientId(id);
    }).catch(() => {
      if (active) setYoutubeConfigError(true);
    });
    const existing = document.querySelector<HTMLScriptElement>('script[data-youtube-google]');
    if (existing) {
      if (googleAccounts()?.oauth2) onGoogleLoaded();
      else existing.addEventListener("load", onGoogleLoaded);
    } else {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.dataset.youtubeGoogle = "true";
      script.addEventListener("load", onGoogleLoaded);
      document.head.appendChild(script);
    }
    return () => {
      active = false;
      document.querySelector<HTMLScriptElement>('script[data-youtube-google]')?.removeEventListener("load", onGoogleLoaded);
    };
  }, [loadYoutubeClientId]);

  const handleGoogleToken = async (response: GoogleTokenResponse) => {
    if (response.error || !response.access_token) {
      toast.error(response.error_description || response.error || "Google permission was not granted.");
      setConnecting(false);
      return;
    }
    try {
      const apiResponse = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
        headers: { Authorization: `Bearer ${response.access_token}` },
      });
      if (!apiResponse.ok) throw new Error(`YouTube channel could not be loaded (${apiResponse.status}). Check that YouTube Data API v3 is enabled for this Google project.`);
      const payload: { items?: Array<{ id: string; snippet?: { title?: string } }> } = await apiResponse.json();
      const item = payload.items?.[0];
      if (!item?.id) throw new Error("No YouTube channel was found for this Google account.");
      uploadToken.current = response.access_token;
      setChannel({ id: item.id, title: item.snippet?.title || "YouTube channel" });
      toast.success(`Connected to ${item.snippet?.title || "YouTube"}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not connect to YouTube.");
    } finally {
      setConnecting(false);
    }
  };

  const connectYoutube = () => {
    if (!youtubeClientId) { toast.error("Google connection is not configured yet."); return; }
    const oauth = googleAccounts()?.oauth2;
    if (!oauth) { toast.error("Google is still loading. Please try again."); return; }
    try {
      setConnecting(true);
      tokenClient.current ??= oauth.initTokenClient({
        client_id: youtubeClientId,
        scope: `${YOUTUBE_READ_SCOPE} ${YOUTUBE_UPLOAD_SCOPE}`,
        callback: (response) => { void handleGoogleToken(response); },
        error_callback: (error) => {
          setConnecting(false);
          if (error.type !== "popup_closed") toast.error(`Google connection failed: ${error.type}`);
        },
      });
      tokenClient.current.requestAccessToken({ prompt: "consent" });
    } catch (error) {
      setConnecting(false);
      toast.error(error instanceof Error ? error.message : "Could not open Google sign-in.");
    }
  };

  const disconnectYoutube = () => {
    if (uploadToken.current) googleAccounts()?.oauth2.revoke(uploadToken.current);
    uploadToken.current = null;
    setChannel(null);
    toast.success("YouTube channel disconnected from this session.");
  };

  const generate = async () => {
    const cleanTopic = topic.trim();
    if (!cleanTopic) {
      toast.error("Please enter a topic.");
      return;
    }
    if (cleanTopic.length > 200) {
      toast.error("Topic must be 200 characters or less.");
      return;
    }

    setLoading(true);
    setSaved(false);
    try {
      const nextResult = await runGeneration({ data: { topic: cleanTopic, language } });
      resetVideo();
      setResult(nextResult);
      setPublishTitle(nextResult.title); setPublishDescription(nextResult.description); setPublishTags(nextResult.tags.join(", "));
      setSaved(true);
      toast.success("Shorts script generated and saved.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "The Shorts script could not be generated.";
      toast.error(message.includes("Unauthorized") ? "Please sign in to generate and save your Shorts script." : message);
    } finally {
      setLoading(false);
    }
  };

  const uploadToYoutube = async () => {
    if (!video || !channel || !uploadToken.current) { toast.error("Please create the MP4 and connect your YouTube channel first."); return; }
    if (!publishTitle.trim()) { toast.error("Please enter a video title."); return; }
    setUploadBusy(true); setUploadedUrl("");
    try {
      const url = await uploadYoutubeVideo(video, uploadToken.current, { title: publishTitle, description: publishDescription, tags: publishTags, privacy, madeForKids });
      setUploadedUrl(url);
      toast.success("Your video has been uploaded to YouTube.");
    } catch (error) { toast.error(error instanceof Error ? error.message : "The upload failed."); }
    finally { setUploadBusy(false); }
  };

  const titleAndDescription = result.title
    ? `${result.title}\n\n${result.description}`
    : "";
  const tagsAndHashtags = result.tags.length
    ? `Tags\n${result.tags.join(", ")}\n\nHashtags\n${result.hashtags.join(" ")}`
    : "";

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <header className="mx-auto max-w-3xl text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-royal/15 text-royal shadow-glow">
            <Youtube className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-primary">Creator Studio</p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
            Bharat AI Sathi - <span className="text-royal">Shorts Agent</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Choose a topic and get a ready-to-record script, title, description, tags and hashtags together.
          </p>
        </header>

        <section className="mx-auto mt-10 max-w-4xl rounded-lg border border-border/70 bg-card/75 p-5 shadow-elegant sm:p-7">
          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_210px]">
            <div>
              <Label htmlFor="shorts-topic">Topic</Label>
              <Input
                id="shorts-topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !loading) void generate();
                }}
                maxLength={200}
                placeholder="Enter a topic, for example: How to earn money with AI"
                className="mt-2 h-11 bg-background/40"
              />
            </div>
            <div>
              <Label htmlFor="shorts-language">Language</Label>
              <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                <SelectTrigger id="shorts-language" className="mt-2 h-11 bg-background/40">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            size="lg"
            onClick={generate}
            disabled={loading || recording || videoBusy || uploadBusy}
            className="mt-6 h-12 w-full bg-royal text-royal-foreground shadow-glow hover:bg-royal/90 sm:w-auto"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            {loading ? "Generating..." : "Generate Shorts Script"}
          </Button>
          <Button variant="outline" onClick={freeScript} disabled={loading || recording || videoBusy || uploadBusy} className="mt-3 h-12 w-full sm:ml-3 sm:w-auto"><Sparkles className="h-4 w-4" /> Create free Hindi Short</Button>
          {saved && (
            <p className="mt-3 flex items-center gap-2 text-sm text-india-green">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Saved to your account
            </p>
          )}
        </section>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          <ResultBox title="Video Script" icon={PlaySquare} value={result.script} placeholder="Your video script will appear here." onChange={result.script ? (value) => { setResult((previous) => ({ ...previous, script: value })); setVideo(null); setVideoUrl(""); setUploadedUrl(""); } : undefined} />
          <ResultBox title="Title + Description" icon={Sparkles} value={titleAndDescription} placeholder="Your title and description will appear here." />
          <ResultBox title="Tags and Hashtags" icon={Youtube} value={tagsAndHashtags} placeholder="Your tags and hashtags will appear here." />
        </div>

        <section className="mt-10 border-t border-border/70 pt-9">
          <h2 className="font-display text-2xl font-bold">Animated Shorts video</h2>
          <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">
            <div className="space-y-5">
              <div>
                <Label htmlFor="character-style">Character</Label>
                <Select value={style} onValueChange={(value) => { setStyle(value as CharacterStyle); setVideo(null); setVideoUrl(""); }}>
                  <SelectTrigger id="character-style" className="mt-2"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="sathi">Sathi</SelectItem><SelectItem value="creator">Creator</SelectItem><SelectItem value="teacher">Teacher</SelectItem></SelectContent>
                </Select>
              </div>
              <p className="text-sm text-muted-foreground">Edit the script, then read it in your own voice. The free Hindi script is a starter template, not AI research. Your microphone recording and character video stay in this browser.</p>
              <div className="flex flex-wrap items-center gap-3">
                {recording ? <Button variant="destructive" onClick={stopRecording}><Square className="h-4 w-4" /> Stop recording · {recordingSeconds}s</Button> : <Button variant="outline" onClick={startRecording} disabled={!result.script || videoBusy}><Mic className="h-4 w-4" /> Record Hindi voice</Button>}
                {recordingUrl && <audio src={recordingUrl} controls aria-label="Voice recording preview" className="h-10 max-w-full" />}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={makeMp4} disabled={!recordedAudio || recording || videoBusy}><PlaySquare className="h-4 w-4" /> {videoBusy ? `Creating MP4 ${videoProgress}%` : "Create 9:16 MP4"}</Button>
                {video && <Button variant="outline" onClick={downloadMp4}><Download className="h-4 w-4" /> Download MP4</Button>}
              </div>
              {video && <video controls playsInline src={videoUrl} aria-label="Shorts MP4 preview" className="aspect-[9/16] max-h-[430px] w-full bg-background object-contain" />}
            </div>
            <div className="mx-auto w-full max-w-[360px]"><canvas ref={canvasRef} width={540} height={960} aria-label="Animated character and subtitle preview" role="img" className="aspect-[9/16] w-full rounded border border-border bg-background" /></div>
          </div>
        </section>

        <section className="mt-7 flex flex-col items-start justify-between gap-5 rounded-lg border border-border/70 bg-card/60 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="font-display text-lg font-semibold">YouTube publishing</h2>
            <p className="mt-1 text-sm text-muted-foreground">{channel ? `Connected: ${channel.title}` : youtubeConfigError ? "The Google connection is not available yet." : "Connect your YouTube channel to upload."}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {signedIn ? (
              <Button variant="outline" onClick={channel ? disconnectYoutube : connectYoutube} disabled={connecting || (!channel && (!googleReady || !youtubeClientId))} className="h-11">
                {connecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Youtube className="h-4 w-4" />}
                {channel ? "Disconnect YouTube" : connecting ? "Connecting..." : "Connect YouTube Channel"}
              </Button>
            ) : (
              <Button variant="outline" asChild className="h-11"><Link to="/auth" search={{ next: "/shorts-agent" }}><Youtube className="h-4 w-4" /> Sign in to connect YouTube</Link></Button>
            )}
          </div>
        </section>
        <section className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="publish-title">YouTube title</Label><Input id="publish-title" className="mt-2" maxLength={100} value={publishTitle} onChange={(e) => setPublishTitle(e.target.value)} /></div>
          <div><Label htmlFor="publish-tags">Tags (comma separated)</Label><Input id="publish-tags" className="mt-2" value={publishTags} onChange={(e) => setPublishTags(e.target.value)} /></div>
          <div className="sm:col-span-2"><Label htmlFor="publish-description">Description</Label><Textarea id="publish-description" className="mt-2" maxLength={5000} value={publishDescription} onChange={(e) => setPublishDescription(e.target.value)} /></div>
          <div><Label htmlFor="publish-privacy">Visibility</Label><Select value={privacy} onValueChange={(value) => setPrivacy(value as typeof privacy)}><SelectTrigger id="publish-privacy" className="mt-2"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="private">Private</SelectItem><SelectItem value="unlisted">Unlisted</SelectItem><SelectItem value="public">Public</SelectItem></SelectContent></Select></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={madeForKids} onChange={(event) => setMadeForKids(event.target.checked)} className="accent-primary" /> This video is made for kids</label>
          <div className="flex items-end"><Button onClick={uploadToYoutube} disabled={!video || !channel || uploadBusy || !publishTitle.trim()} className="h-11 w-full bg-royal text-royal-foreground hover:bg-royal/90"><Upload className="h-4 w-4" /> {uploadBusy ? "Uploading…" : "Upload to YouTube"}</Button></div>
          {uploadedUrl && <a className="text-sm text-primary underline sm:col-span-2" href={uploadedUrl} target="_blank" rel="noopener noreferrer">View uploaded video on YouTube</a>}
        </section>

        <section className="mx-auto mt-14 max-w-3xl" aria-label="Shorts Agent guide">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              The Shorts Agent helps small creators turn one topic into a complete YouTube
              Shorts package: a short spoken script, a title, a description, tags and hashtags
              in Hindi, Punjabi or English. Instead of staring at a blank page, you start from
              a structured draft built around a strong opening hook, then edit it in your own
              words. You can also create a free Hindi starter script, record your own voice,
              choose an animated character, and export a vertical 9:16 MP4 video from your
              browser. If you wish, you can connect your YouTube channel and upload the video
              with your chosen title, description, tags and visibility. You stay in control of
              every word before anything is published.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>Enter one clear topic, up to 200 characters, and choose Hindi, Punjabi or English. A specific topic such as “three UPI safety tips for shopkeepers” works better than a vague one.</li>
            <li>Tap <strong className="text-foreground">Generate Shorts Script</strong> and sign in if asked, because generated scripts are saved to your account. Or use <strong className="text-foreground">Create free Hindi Short</strong> for an editable starter template.</li>
            <li>Read the script carefully, correct every fact, and rewrite lines so they sound like you. Copy the title, description, tags and hashtags, or adjust them in the publishing fields below.</li>
            <li>Choose a character style, tap <strong className="text-foreground">Record Hindi voice</strong>, allow the microphone, and read the script naturally. Recording stops automatically before one minute.</li>
            <li>Tap <strong className="text-foreground">Create 9:16 MP4</strong>, preview the finished vertical video, and download it to your phone or computer.</li>
            <li>To publish directly, sign in, connect your YouTube channel with Google permission, set visibility to private, unlisted or public, declare whether it is made for kids, and tap Upload to YouTube.</li>
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Practical examples</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              A mobile repair shop owner in Ludhiana can make a Hindi Short on “three settings
              that save phone battery”, record it in his own voice, and upload it privately
              first to check the captions and sound. A teacher in Patna can turn one exam tip
              into a daily Short, reusing the title and hashtag structure while changing the
              example each time. A farmer creator near Amritsar can explain one seasonal crop
              precaution in Punjabi, but must verify weather and agriculture advice from
              official sources before recording. A student in Indore can practise English
              Shorts about study habits. Whatever the topic, never copy another creator’s
              script, music or clips, and never present the free starter template as researched
              fact without checking it yourself.
            </p>
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Do I need to sign in to use the Shorts Agent?</summary>
              <p className="mt-2 text-sm text-muted-foreground">You can read this guide and try the free Hindi starter flow without signing in. Generating and saving an AI script, and connecting YouTube for upload, require sign-in so your work and channel stay linked to your account.</p>
            </details>
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Where do my voice recording and video go?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Recording and MP4 creation happen in your browser, and the files stay on your device until you download them or choose to upload. Nothing is published to YouTube until you connect your channel and tap upload.</p>
            </details>
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Can I edit the script before recording?</summary>
              <p className="mt-2 text-sm text-muted-foreground">Yes, and you should. The script box is editable, so fix facts, shorten long lines, and add your own example. Editing the script clears the old video, so create a fresh MP4 after your final recording.</p>
            </details>
            <details className="glass rounded-2xl border border-border/60 p-5">
              <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Will this tool guarantee views on my Short?</summary>
              <p className="mt-2 text-sm text-muted-foreground">No tool can guarantee views. A clear hook, honest title, good sound and regular posting improve your chances, but results depend on your topic, audience and consistency. Upload privately first and review quality before going public.</p>
            </details>
          </div>
        </section>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Existing full Creator Studio tools are also available in <Link to="/creator" className="font-medium text-primary hover:underline">Creator Studio</Link>.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}