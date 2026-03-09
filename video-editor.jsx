import { useState, useRef, useEffect, useCallback } from "react";

const FILTERS = [
  { name: "None", css: "none" },
  { name: "Vintage", css: "sepia(0.6) contrast(1.1) brightness(0.95)" },
  { name: "Cool", css: "saturate(0.8) hue-rotate(20deg) brightness(1.05)" },
  { name: "Warm", css: "saturate(1.3) hue-rotate(-15deg) brightness(1.05)" },
  { name: "B&W", css: "grayscale(1) contrast(1.2)" },
  { name: "Dramatic", css: "contrast(1.4) saturate(1.2) brightness(0.9)" },
  { name: "Fade", css: "contrast(0.85) brightness(1.15) saturate(0.7)" },
  { name: "Vivid", css: "saturate(1.8) contrast(1.1)" },
  { name: "Cinema", css: "contrast(1.2) brightness(0.95) saturate(0.9) sepia(0.15)" },
  { name: "Noir", css: "grayscale(0.8) contrast(1.5) brightness(0.85)" },
];

const FONTS = [
  "Arial Black", "Georgia", "Courier New", "Impact", "Trebuchet MS",
  "Verdana", "Comic Sans MS", "Palatino", "Lucida Console"
];

const TEXT_ANIMATIONS = ["none", "fadeIn", "slideUp", "slideLeft", "typewriter", "bounce", "glow"];

const TRANSITIONS = ["none", "fade", "dissolve", "wipeRight", "wipeDown"];

const Icon = ({ type, size = 18 }) => {
  const s = { width: size, height: size, display: "inline-block", verticalAlign: "middle" };
  const svgProps = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

  const icons = {
    play: <svg {...svgProps}><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none"/></svg>,
    pause: <svg {...svgProps}><rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none"/></svg>,
    skipBack: <svg {...svgProps}><polygon points="11 19 2 12 11 5 11 19" fill="currentColor" stroke="none"/><line x1="22" y1="5" x2="22" y2="19"/></svg>,
    skipForward: <svg {...svgProps}><polygon points="13 19 22 12 13 5 13 19" fill="currentColor" stroke="none"/><line x1="2" y1="5" x2="2" y2="19"/></svg>,
    scissors: <svg {...svgProps}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>,
    type: <svg {...svgProps}><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>,
    sliders: <svg {...svgProps}><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="10" r="2" fill="currentColor"/><circle cx="20" cy="14" r="2" fill="currentColor"/></svg>,
    upload: <svg {...svgProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
    download: <svg {...svgProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    trash: <svg {...svgProps}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    copy: <svg {...svgProps}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
    film: <svg {...svgProps}><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/></svg>,
    music: <svg {...svgProps}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
    undo: <svg {...svgProps}><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>,
    redo: <svg {...svgProps}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.13-9.36L23 10"/></svg>,
    zoomIn: <svg {...svgProps}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
    zoomOut: <svg {...svgProps}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
    volume: <svg {...svgProps}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>,
    mute: <svg {...svgProps}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>,
    layers: <svg {...svgProps}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    move: <svg {...svgProps}><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>,
    image: <svg {...svgProps}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    crop: <svg {...svgProps}><path d="M6.13 1L6 16a2 2 0 002 2h15"/><path d="M1 6.13L16 6a2 2 0 012 2v15"/></svg>,
    speed: <svg {...svgProps}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    star: <svg {...svgProps}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" stroke="none"/></svg>,
    x: <svg {...svgProps}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    check: <svg {...svgProps}><polyline points="20 6 9 17 4 12"/></svg>,
    plus: <svg {...svgProps}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    minus: <svg {...svgProps}><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    chevLeft: <svg {...svgProps}><polyline points="15 18 9 12 15 6"/></svg>,
    chevRight: <svg {...svgProps}><polyline points="9 18 15 12 9 6"/></svg>,
    maximize: <svg {...svgProps}><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>,
    grid: <svg {...svgProps}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    sparkle: <svg {...svgProps}><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" fill="currentColor"/></svg>,
  };
  return <span style={s}>{icons[type] || null}</span>;
};

const formatTime = (s) => {
  if (!s || isNaN(s)) return "00:00.0";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const ms = Math.floor((s % 1) * 10);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${ms}`;
};

export default function VideoEditor() {
  const [video, setVideo] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [activeFilter, setActiveFilter] = useState(0);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(100);
  const [activePanel, setActivePanel] = useState("filters");
  const [textOverlays, setTextOverlays] = useState([]);
  const [selectedText, setSelectedText] = useState(null);
  const [timelineZoom, setTimelineZoom] = useState(1);
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [showExport, setShowExport] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [audioTracks, setAudioTracks] = useState([]);
  const [draggingText, setDraggingText] = useState(null);
  const [splitPoints, setSplitPoints] = useState([]);
  const [transition, setTransition] = useState("none");

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const timelineRef = useRef(null);
  const fileRef = useRef(null);
  const audioRef = useRef(null);
  const animRef = useRef(null);
  const previewRef = useRef(null);

  const pushHistory = useCallback((state) => {
    setHistory(h => [...h.slice(0, historyIdx + 1), state]);
    setHistoryIdx(i => i + 1);
  }, [historyIdx]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setVideo(file);
    setPlaying(false);
    setCurTime(0);
    setTrimStart(0);
    setTrimEnd(100);
    setTextOverlays([]);
    setSplitPoints([]);
    setActiveFilter(0);
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
  };

  const handleAudioFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAudioTracks(t => [...t, { name: file.name, url, volume: 0.8, id: Date.now() }]);
  };

  useEffect(() => {
    if (!videoRef.current) return;
    const v = videoRef.current;
    const onLoaded = () => {
      setDuration(v.duration);
      setTrimEnd(100);
    };
    const onTime = () => setCurTime(v.currentTime);
    const onEnd = () => setPlaying(false);
    v.addEventListener("loadedmetadata", onLoaded);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("loadedmetadata", onLoaded);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
    };
  }, [videoUrl]);

  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      const startT = (trimStart / 100) * duration;
      if (currentTime < startT || currentTime >= (trimEnd / 100) * duration) {
        videoRef.current.currentTime = startT;
      }
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  useEffect(() => {
    if (playing && videoRef.current) {
      const endT = (trimEnd / 100) * duration;
      if (currentTime >= endT) {
        videoRef.current.pause();
        setPlaying(false);
      }
    }
  }, [currentTime, playing, trimEnd, duration]);

  const seek = (e) => {
    if (!timelineRef.current || !videoRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    videoRef.current.currentTime = pct * duration;
  };

  const addTextOverlay = () => {
    const newT = {
      id: Date.now(),
      text: "Your Text",
      x: 50, y: 50,
      fontSize: 32,
      color: "#ffffff",
      bgColor: "transparent",
      font: "Arial Black",
      bold: true,
      italic: false,
      startTime: currentTime,
      endTime: Math.min(currentTime + 3, duration),
      animation: "none",
      opacity: 1,
      rotation: 0,
      shadow: true,
    };
    setTextOverlays(t => [...t, newT]);
    setSelectedText(newT.id);
    pushHistory({ textOverlays: [...textOverlays, newT] });
  };

  const updateText = (id, updates) => {
    setTextOverlays(t => t.map(o => o.id === id ? { ...o, ...updates } : o));
  };

  const deleteText = (id) => {
    setTextOverlays(t => t.filter(o => o.id !== id));
    if (selectedText === id) setSelectedText(null);
  };

  const splitAtPlayhead = () => {
    if (!duration) return;
    const pct = (currentTime / duration) * 100;
    if (pct > trimStart && pct < trimEnd) {
      setSplitPoints(sp => [...sp, pct].sort((a, b) => a - b));
    }
  };

  const getFilterCSS = () => {
    let f = FILTERS[activeFilter].css;
    const adjustments = `brightness(${brightness / 100}) contrast(${contrast / 100}) saturate(${saturation / 100})`;
    return f === "none" ? adjustments : `${f} ${adjustments}`;
  };

  const selectedOverlay = textOverlays.find(t => t.id === selectedText);

  const renderPreview = () => {
    if (!videoUrl) return null;
    const visibleTexts = textOverlays.filter(
      t => currentTime >= t.startTime && currentTime <= t.endTime
    );
    return (
      <div ref={previewRef} style={{ position: "relative", width: "100%", height: "100%", background: "#000", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <video
          ref={videoRef}
          src={videoUrl}
          style={{ maxWidth: "100%", maxHeight: "100%", filter: getFilterCSS(), objectFit: "contain" }}
          playsInline
        />
        {visibleTexts.map(t => {
          const progress = (currentTime - t.startTime) / (t.endTime - t.startTime);
          let animStyle = {};
          if (t.animation === "fadeIn") animStyle = { opacity: Math.min(1, progress * 3) * t.opacity };
          else if (t.animation === "slideUp") animStyle = { transform: `translateY(${Math.max(0, (1 - progress * 3)) * 40}px) rotate(${t.rotation}deg)`, opacity: Math.min(1, progress * 3) * t.opacity };
          else if (t.animation === "slideLeft") animStyle = { transform: `translateX(${Math.max(0, (1 - progress * 3)) * 60}px) rotate(${t.rotation}deg)`, opacity: Math.min(1, progress * 3) * t.opacity };
          else if (t.animation === "bounce") animStyle = { transform: `translateY(${Math.sin(progress * Math.PI * 4) * 10}px) rotate(${t.rotation}deg)` };
          else if (t.animation === "glow") animStyle = { textShadow: `0 0 ${10 + Math.sin(progress * Math.PI * 6) * 10}px ${t.color}` };
          else animStyle = { transform: `rotate(${t.rotation}deg)` };

          return (
            <div
              key={t.id}
              onClick={(e) => { e.stopPropagation(); setSelectedText(t.id); }}
              onMouseDown={(e) => {
                e.preventDefault();
                setDraggingText(t.id);
                const startX = e.clientX, startY = e.clientY;
                const origX = t.x, origY = t.y;
                const rect = previewRef.current.getBoundingClientRect();
                const onMove = (me) => {
                  const dx = ((me.clientX - startX) / rect.width) * 100;
                  const dy = ((me.clientY - startY) / rect.height) * 100;
                  updateText(t.id, { x: Math.max(0, Math.min(100, origX + dx)), y: Math.max(0, Math.min(100, origY + dy)) });
                };
                const onUp = () => { setDraggingText(null); window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
                window.addEventListener("mousemove", onMove);
                window.addEventListener("mouseup", onUp);
              }}
              style={{
                position: "absolute",
                left: `${t.x}%`, top: `${t.y}%`,
                transform: `translate(-50%, -50%) ${animStyle.transform || ""}`,
                fontSize: `${t.fontSize}px`,
                color: t.color,
                fontFamily: t.font,
                fontWeight: t.bold ? "bold" : "normal",
                fontStyle: t.italic ? "italic" : "normal",
                background: t.bgColor,
                padding: t.bgColor !== "transparent" ? "4px 12px" : "0",
                borderRadius: 4,
                cursor: "move",
                userSelect: "none",
                opacity: animStyle.opacity ?? t.opacity,
                textShadow: t.shadow && !animStyle.textShadow ? "2px 2px 8px rgba(0,0,0,0.8)" : (animStyle.textShadow || "none"),
                border: selectedText === t.id ? "2px dashed #00d4ff" : "2px dashed transparent",
                whiteSpace: "nowrap",
                zIndex: 10,
                ...animStyle,
              }}
            >
              {t.text}
            </div>
          );
        })}
      </div>
    );
  };

  const panelBtns = [
    { key: "filters", icon: "sparkle", label: "Filters" },
    { key: "adjust", icon: "sliders", label: "Adjust" },
    { key: "text", icon: "type", label: "Text" },
    { key: "speed", icon: "speed", label: "Speed" },
    { key: "audio", icon: "music", label: "Audio" },
    { key: "transition", icon: "layers", label: "Trans." },
  ];

  const renderPanel = () => {
    const panelStyle = { padding: "12px 16px", overflowY: "auto", height: "100%" };
    const labelStyle = { fontSize: 11, color: "#8a8f98", marginBottom: 6, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" };
    const sliderTrack = { width: "100%", height: 4, appearance: "none", background: "#2a2d35", borderRadius: 2, outline: "none", cursor: "pointer" };

    if (activePanel === "filters") {
      return (
        <div style={panelStyle}>
          <div style={labelStyle}>Video Filters</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {FILTERS.map((f, i) => (
              <button key={f.name} onClick={() => setActiveFilter(i)} style={{
                background: activeFilter === i ? "linear-gradient(135deg, #00d4ff22, #7c3aed22)" : "#1e2028",
                border: activeFilter === i ? "1.5px solid #00d4ff" : "1.5px solid #2a2d35",
                borderRadius: 8, padding: "10px 8px", cursor: "pointer", color: activeFilter === i ? "#00d4ff" : "#c8ccd4",
                fontSize: 12, fontWeight: 600, transition: "all 0.15s",
              }}>
                {f.name}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activePanel === "adjust") {
      const Slider = ({ label, value, onChange, min = 0, max = 200 }) => (
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: "#c8ccd4" }}>{label}</span>
            <span style={{ fontSize: 12, color: "#00d4ff", fontWeight: 600 }}>{value}%</span>
          </div>
          <input type="range" min={min} max={max} value={value} onChange={e => onChange(+e.target.value)}
            style={{ ...sliderTrack, accentColor: "#00d4ff" }} />
        </div>
      );
      return (
        <div style={panelStyle}>
          <div style={labelStyle}>Adjustments</div>
          <Slider label="Brightness" value={brightness} onChange={setBrightness} />
          <Slider label="Contrast" value={contrast} onChange={setContrast} />
          <Slider label="Saturation" value={saturation} onChange={setSaturation} />
          <button onClick={() => { setBrightness(100); setContrast(100); setSaturation(100); }} style={{
            width: "100%", padding: "8px", background: "#2a2d35", border: "none", borderRadius: 6,
            color: "#8a8f98", cursor: "pointer", fontSize: 12, marginTop: 8
          }}>Reset All</button>
        </div>
      );
    }

    if (activePanel === "text") {
      return (
        <div style={panelStyle}>
          <div style={labelStyle}>Text Overlays</div>
          <button onClick={addTextOverlay} style={{
            width: "100%", padding: "10px", background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
            border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700, marginBottom: 12,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6
          }}>
            <Icon type="plus" size={16} /> Add Text
          </button>
          {selectedOverlay && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input value={selectedOverlay.text} onChange={e => updateText(selectedOverlay.id, { text: e.target.value })} style={{
                background: "#1a1c22", border: "1px solid #2a2d35", borderRadius: 6, padding: "8px 10px",
                color: "#fff", fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box"
              }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 11, color: "#8a8f98", marginBottom: 4 }}>Font</div>
                  <select value={selectedOverlay.font} onChange={e => updateText(selectedOverlay.id, { font: e.target.value })} style={{
                    width: "100%", background: "#1a1c22", border: "1px solid #2a2d35", borderRadius: 6,
                    padding: "6px", color: "#fff", fontSize: 11, outline: "none"
                  }}>
                    {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#8a8f98", marginBottom: 4 }}>Size</div>
                  <input type="number" min={8} max={120} value={selectedOverlay.fontSize}
                    onChange={e => updateText(selectedOverlay.id, { fontSize: +e.target.value })}
                    style={{ width: "100%", background: "#1a1c22", border: "1px solid #2a2d35", borderRadius: 6, padding: "6px", color: "#fff", fontSize: 12, outline: "none", boxSizing: "border-box" }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 11, color: "#8a8f98", marginBottom: 4 }}>Color</div>
                  <input type="color" value={selectedOverlay.color} onChange={e => updateText(selectedOverlay.id, { color: e.target.value })}
                    style={{ width: "100%", height: 32, border: "none", borderRadius: 6, cursor: "pointer", background: "none" }} />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#8a8f98", marginBottom: 4 }}>BG Color</div>
                  <div style={{ display: "flex", gap: 4 }}>
                    <input type="color" value={selectedOverlay.bgColor === "transparent" ? "#000000" : selectedOverlay.bgColor}
                      onChange={e => updateText(selectedOverlay.id, { bgColor: e.target.value })}
                      style={{ flex: 1, height: 32, border: "none", borderRadius: 6, cursor: "pointer", background: "none" }} />
                    <button onClick={() => updateText(selectedOverlay.id, { bgColor: "transparent" })} style={{
                      background: "#2a2d35", border: "none", borderRadius: 6, color: "#8a8f98", padding: "0 8px", cursor: "pointer", fontSize: 10
                    }}>Clear</button>
                  </div>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#8a8f98", marginBottom: 4 }}>Animation</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4 }}>
                  {TEXT_ANIMATIONS.map(a => (
                    <button key={a} onClick={() => updateText(selectedOverlay.id, { animation: a })} style={{
                      background: selectedOverlay.animation === a ? "#00d4ff22" : "#1a1c22",
                      border: selectedOverlay.animation === a ? "1px solid #00d4ff" : "1px solid #2a2d35",
                      borderRadius: 4, padding: "5px 4px", color: selectedOverlay.animation === a ? "#00d4ff" : "#8a8f98",
                      cursor: "pointer", fontSize: 10, fontWeight: 600, textTransform: "capitalize"
                    }}>{a}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => updateText(selectedOverlay.id, { bold: !selectedOverlay.bold })} style={{
                  flex: 1, padding: 6, background: selectedOverlay.bold ? "#00d4ff22" : "#1a1c22",
                  border: selectedOverlay.bold ? "1px solid #00d4ff" : "1px solid #2a2d35",
                  borderRadius: 4, color: selectedOverlay.bold ? "#00d4ff" : "#8a8f98", fontWeight: "bold", cursor: "pointer", fontSize: 13
                }}>B</button>
                <button onClick={() => updateText(selectedOverlay.id, { italic: !selectedOverlay.italic })} style={{
                  flex: 1, padding: 6, background: selectedOverlay.italic ? "#00d4ff22" : "#1a1c22",
                  border: selectedOverlay.italic ? "1px solid #00d4ff" : "1px solid #2a2d35",
                  borderRadius: 4, color: selectedOverlay.italic ? "#00d4ff" : "#8a8f98", fontStyle: "italic", cursor: "pointer", fontSize: 13
                }}>I</button>
                <button onClick={() => updateText(selectedOverlay.id, { shadow: !selectedOverlay.shadow })} style={{
                  flex: 1, padding: 6, background: selectedOverlay.shadow ? "#00d4ff22" : "#1a1c22",
                  border: selectedOverlay.shadow ? "1px solid #00d4ff" : "1px solid #2a2d35",
                  borderRadius: 4, color: selectedOverlay.shadow ? "#00d4ff" : "#8a8f98", cursor: "pointer", fontSize: 11
                }}>Shadow</button>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#8a8f98", marginBottom: 4 }}>Opacity: {Math.round(selectedOverlay.opacity * 100)}%</div>
                <input type="range" min={0} max={100} value={selectedOverlay.opacity * 100}
                  onChange={e => updateText(selectedOverlay.id, { opacity: +e.target.value / 100 })}
                  style={{ ...sliderTrack, accentColor: "#00d4ff" }} />
              </div>
              <button onClick={() => deleteText(selectedOverlay.id)} style={{
                padding: "8px", background: "#ff4757", border: "none", borderRadius: 6,
                color: "#fff", cursor: "pointer", fontSize: 12, fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 4
              }}><Icon type="trash" size={14} /> Delete</button>
            </div>
          )}
          {textOverlays.length > 0 && (
            <div style={{ marginTop: 12 }}>
              <div style={labelStyle}>All Overlays</div>
              {textOverlays.map(t => (
                <div key={t.id} onClick={() => setSelectedText(t.id)} style={{
                  padding: "8px 10px", background: selectedText === t.id ? "#00d4ff15" : "#1a1c22",
                  border: selectedText === t.id ? "1px solid #00d4ff44" : "1px solid #2a2d35",
                  borderRadius: 6, marginBottom: 4, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center"
                }}>
                  <span style={{ color: "#c8ccd4", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 140 }}>{t.text}</span>
                  <span style={{ color: "#8a8f98", fontSize: 10 }}>{formatTime(t.startTime)} - {formatTime(t.endTime)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (activePanel === "speed") {
      const speeds = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3];
      return (
        <div style={panelStyle}>
          <div style={labelStyle}>Playback Speed</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {speeds.map(s => (
              <button key={s} onClick={() => setPlaybackRate(s)} style={{
                background: playbackRate === s ? "linear-gradient(135deg, #00d4ff22, #7c3aed22)" : "#1e2028",
                border: playbackRate === s ? "1.5px solid #00d4ff" : "1.5px solid #2a2d35",
                borderRadius: 8, padding: "12px 8px", cursor: "pointer",
                color: playbackRate === s ? "#00d4ff" : "#c8ccd4", fontSize: 14, fontWeight: 700
              }}>{s}x</button>
            ))}
          </div>
        </div>
      );
    }

    if (activePanel === "audio") {
      return (
        <div style={panelStyle}>
          <div style={labelStyle}>Audio</div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, color: "#c8ccd4", marginBottom: 6 }}>Video Volume</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button onClick={() => setMuted(!muted)} style={{ background: "none", border: "none", color: muted ? "#ff4757" : "#00d4ff", cursor: "pointer" }}>
                <Icon type={muted ? "mute" : "volume"} size={18} />
              </button>
              <input type="range" min={0} max={100} value={muted ? 0 : volume * 100}
                onChange={e => { setVolume(+e.target.value / 100); setMuted(false); }}
                style={{ ...sliderTrack, flex: 1, accentColor: "#00d4ff" }} />
              <span style={{ fontSize: 11, color: "#8a8f98", minWidth: 32 }}>{Math.round(volume * 100)}%</span>
            </div>
          </div>
          <button onClick={() => audioRef.current?.click()} style={{
            width: "100%", padding: "10px", background: "#1e2028",
            border: "1.5px dashed #2a2d35", borderRadius: 8, color: "#8a8f98", cursor: "pointer", fontSize: 12,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6
          }}>
            <Icon type="music" size={16} /> Add Audio Track
          </button>
          <input ref={audioRef} type="file" accept="audio/*" onChange={handleAudioFile} style={{ display: "none" }} />
          {audioTracks.map(track => (
            <div key={track.id} style={{ marginTop: 8, padding: "8px", background: "#1a1c22", borderRadius: 6, border: "1px solid #2a2d35" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ color: "#c8ccd4", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 140 }}>{track.name}</span>
                <button onClick={() => setAudioTracks(t => t.filter(x => x.id !== track.id))} style={{
                  background: "none", border: "none", color: "#ff4757", cursor: "pointer"
                }}><Icon type="trash" size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (activePanel === "transition") {
      return (
        <div style={panelStyle}>
          <div style={labelStyle}>Transitions</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
            {TRANSITIONS.map(t => (
              <button key={t} onClick={() => setTransition(t)} style={{
                background: transition === t ? "linear-gradient(135deg, #00d4ff22, #7c3aed22)" : "#1e2028",
                border: transition === t ? "1.5px solid #00d4ff" : "1.5px solid #2a2d35",
                borderRadius: 8, padding: "10px 8px", cursor: "pointer",
                color: transition === t ? "#00d4ff" : "#c8ccd4",
                fontSize: 12, fontWeight: 600, textTransform: "capitalize"
              }}>{t === "none" ? "None" : t}</button>
            ))}
          </div>
          {splitPoints.length === 0 && (
            <p style={{ color: "#8a8f98", fontSize: 11, marginTop: 12, lineHeight: 1.5 }}>
              Split your clip first using the scissors tool, then apply transitions between segments.
            </p>
          )}
        </div>
      );
    }
  };

  const tlPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div style={{
      width: "100%", height: "100vh", background: "#111318", color: "#e4e6ea",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      display: "flex", flexDirection: "column", overflow: "hidden", userSelect: "none",
    }}>
      {/* Top Bar */}
      <div style={{
        height: 48, background: "#16181e", borderBottom: "1px solid #1e2028",
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexShrink: 0
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
            borderRadius: 6, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon type="film" size={16} />
          </div>
          <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: -0.3 }}>
            <span style={{ color: "#00d4ff" }}>Free</span>Cut
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <button onClick={() => fileRef.current?.click()} style={{
            background: "#1e2028", border: "1px solid #2a2d35", borderRadius: 6,
            padding: "6px 14px", color: "#c8ccd4", cursor: "pointer", fontSize: 12, fontWeight: 600,
            display: "flex", alignItems: "center", gap: 5
          }}><Icon type="upload" size={14} /> Import</button>
          <input ref={fileRef} type="file" accept="video/*" onChange={handleFile} style={{ display: "none" }} />
          {videoUrl && (
            <button onClick={() => setShowExport(true)} style={{
              background: "linear-gradient(135deg, #00d4ff, #7c3aed)", border: "none", borderRadius: 6,
              padding: "6px 14px", color: "#fff", cursor: "pointer", fontSize: 12, fontWeight: 700,
              display: "flex", alignItems: "center", gap: 5
            }}><Icon type="download" size={14} /> Export</button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden", minHeight: 0 }}>
        {/* Left Tool Panel */}
        <div style={{ width: 52, background: "#16181e", borderRight: "1px solid #1e2028", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 8, gap: 2, flexShrink: 0 }}>
          {panelBtns.map(b => (
            <button key={b.key} onClick={() => setActivePanel(b.key)} style={{
              width: 44, padding: "8px 0", background: activePanel === b.key ? "#00d4ff15" : "transparent",
              border: "none", borderRadius: 6, cursor: "pointer", display: "flex", flexDirection: "column",
              alignItems: "center", gap: 3, color: activePanel === b.key ? "#00d4ff" : "#6b7080",
              transition: "all 0.15s"
            }}>
              <Icon type={b.icon} size={18} />
              <span style={{ fontSize: 9, fontWeight: 600 }}>{b.label}</span>
            </button>
          ))}
        </div>

        {/* Properties Panel */}
        <div style={{ width: 220, background: "#16181e", borderRight: "1px solid #1e2028", overflowY: "auto", flexShrink: 0 }}>
          {renderPanel()}
        </div>

        {/* Preview Area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0b0e", minHeight: 0 }}
            onClick={() => setSelectedText(null)}>
            {!videoUrl ? (
              <div onClick={() => fileRef.current?.click()} style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 16,
                cursor: "pointer", padding: 40
              }}>
                <div style={{
                  width: 80, height: 80, borderRadius: 20, border: "2px dashed #2a2d35",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "#16181e"
                }}>
                  <Icon type="upload" size={32} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#e4e6ea", marginBottom: 6 }}>Drop your video here</div>
                  <div style={{ fontSize: 13, color: "#6b7080" }}>or click to browse — MP4, WebM, MOV</div>
                </div>
              </div>
            ) : renderPreview()}
          </div>

          {/* Transport Controls */}
          {videoUrl && (
            <div style={{
              height: 56, background: "#16181e", borderTop: "1px solid #1e2028",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexShrink: 0
            }}>
              <span style={{ fontSize: 12, color: "#00d4ff", fontFamily: "monospace", fontWeight: 600, minWidth: 68 }}>
                {formatTime(currentTime)}
              </span>
              <button onClick={() => { if (videoRef.current) videoRef.current.currentTime = Math.max(0, currentTime - 5); }}
                style={{ background: "none", border: "none", color: "#c8ccd4", cursor: "pointer" }}>
                <Icon type="skipBack" size={18} />
              </button>
              <button onClick={togglePlay} style={{
                width: 40, height: 40, borderRadius: "50%",
                background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
                border: "none", color: "#fff", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Icon type={playing ? "pause" : "play"} size={18} />
              </button>
              <button onClick={() => { if (videoRef.current) videoRef.current.currentTime = Math.min(duration, currentTime + 5); }}
                style={{ background: "none", border: "none", color: "#c8ccd4", cursor: "pointer" }}>
                <Icon type="skipForward" size={18} />
              </button>
              <span style={{ fontSize: 12, color: "#6b7080", fontFamily: "monospace", minWidth: 68 }}>
                {formatTime(duration)}
              </span>
              <div style={{ width: 1, height: 24, background: "#2a2d35" }} />
              <span style={{ fontSize: 11, color: "#6b7080" }}>{playbackRate}x</span>
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      {videoUrl && (
        <div style={{
          height: 140, background: "#16181e", borderTop: "1px solid #1e2028", flexShrink: 0,
          display: "flex", flexDirection: "column"
        }}>
          {/* Timeline toolbar */}
          <div style={{
            height: 36, display: "flex", alignItems: "center", padding: "0 12px", gap: 6,
            borderBottom: "1px solid #1e2028"
          }}>
            <button onClick={splitAtPlayhead} title="Split at playhead" style={{
              background: "#1e2028", border: "1px solid #2a2d35", borderRadius: 4,
              padding: "4px 10px", color: "#c8ccd4", cursor: "pointer", fontSize: 11, fontWeight: 600,
              display: "flex", alignItems: "center", gap: 4
            }}><Icon type="scissors" size={14} /> Split</button>
            <div style={{ flex: 1 }} />
            <button onClick={() => setTimelineZoom(z => Math.max(0.5, z - 0.25))} style={{
              background: "none", border: "none", color: "#6b7080", cursor: "pointer"
            }}><Icon type="zoomOut" size={16} /></button>
            <span style={{ fontSize: 10, color: "#6b7080", minWidth: 36, textAlign: "center" }}>{Math.round(timelineZoom * 100)}%</span>
            <button onClick={() => setTimelineZoom(z => Math.min(4, z + 0.25))} style={{
              background: "none", border: "none", color: "#6b7080", cursor: "pointer"
            }}><Icon type="zoomIn" size={16} /></button>
          </div>

          {/* Timeline tracks */}
          <div style={{ flex: 1, overflowX: "auto", overflowY: "hidden", padding: "8px 12px" }}>
            {/* Ruler */}
            <div style={{ height: 16, position: "relative", marginBottom: 4, minWidth: `${100 * timelineZoom}%` }}>
              {Array.from({ length: Math.ceil(duration / 5) + 1 }).map((_, i) => {
                const t = i * 5;
                const pct = (t / duration) * 100;
                return pct <= 100 ? (
                  <span key={i} style={{
                    position: "absolute", left: `${pct}%`, fontSize: 9, color: "#4a4f5a",
                    transform: "translateX(-50%)", fontFamily: "monospace"
                  }}>{formatTime(t)}</span>
                ) : null;
              })}
            </div>

            {/* Video track */}
            <div
              ref={timelineRef}
              onClick={seek}
              style={{
                height: 36, background: "#1a1c22", borderRadius: 6,
                position: "relative", cursor: "crosshair", marginBottom: 4,
                minWidth: `${100 * timelineZoom}%`,
                overflow: "hidden"
              }}
            >
              {/* Trim region */}
              <div style={{
                position: "absolute", left: `${trimStart}%`, width: `${trimEnd - trimStart}%`,
                height: "100%", background: "linear-gradient(90deg, #00d4ff33, #7c3aed33)",
                borderRadius: 4
              }} />
              {/* Trim handles */}
              <div onMouseDown={(e) => {
                e.stopPropagation();
                const rect = timelineRef.current.getBoundingClientRect();
                const onMove = (me) => {
                  const pct = Math.max(0, Math.min(trimEnd - 2, ((me.clientX - rect.left) / rect.width) * 100));
                  setTrimStart(pct);
                };
                const onUp = () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
                window.addEventListener("mousemove", onMove);
                window.addEventListener("mouseup", onUp);
              }} style={{
                position: "absolute", left: `${trimStart}%`, top: 0, width: 6, height: "100%",
                background: "#00d4ff", borderRadius: "4px 0 0 4px", cursor: "col-resize", zIndex: 5
              }} />
              <div onMouseDown={(e) => {
                e.stopPropagation();
                const rect = timelineRef.current.getBoundingClientRect();
                const onMove = (me) => {
                  const pct = Math.max(trimStart + 2, Math.min(100, ((me.clientX - rect.left) / rect.width) * 100));
                  setTrimEnd(pct);
                };
                const onUp = () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
                window.addEventListener("mousemove", onMove);
                window.addEventListener("mouseup", onUp);
              }} style={{
                position: "absolute", left: `${trimEnd}%`, top: 0, width: 6, height: "100%",
                background: "#7c3aed", borderRadius: "0 4px 4px 0", cursor: "col-resize", zIndex: 5,
                transform: "translateX(-6px)"
              }} />
              {/* Split markers */}
              {splitPoints.map((sp, i) => (
                <div key={i} style={{
                  position: "absolute", left: `${sp}%`, top: 0, width: 2, height: "100%",
                  background: "#ff6b35", zIndex: 4
                }}>
                  <div style={{ position: "absolute", top: -3, left: -3, width: 8, height: 8, background: "#ff6b35", borderRadius: "50%" }} />
                </div>
              ))}
              {/* Waveform decoration */}
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 8px", gap: 1, opacity: 0.3 }}>
                {Array.from({ length: 80 }).map((_, i) => (
                  <div key={i} style={{
                    flex: 1, height: `${20 + Math.sin(i * 0.5) * 30 + Math.random() * 30}%`,
                    background: "#00d4ff", borderRadius: 1, minWidth: 2
                  }} />
                ))}
              </div>
              {/* Playhead */}
              <div style={{
                position: "absolute", left: `${tlPct}%`, top: -4, width: 2, height: "calc(100% + 8px)",
                background: "#fff", zIndex: 10, pointerEvents: "none"
              }}>
                <div style={{ position: "absolute", top: -2, left: -5, width: 12, height: 8, background: "#fff", borderRadius: "3px 3px 0 0", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
              </div>
              <div style={{
                position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)",
                fontSize: 10, color: "#6b7080", fontWeight: 600, pointerEvents: "none"
              }}>
                <Icon type="film" size={12} /> VIDEO
              </div>
            </div>

            {/* Text overlay tracks */}
            {textOverlays.length > 0 && (
              <div style={{ height: 24, position: "relative", marginBottom: 4, minWidth: `${100 * timelineZoom}%` }}>
                {textOverlays.map(t => {
                  const left = (t.startTime / duration) * 100;
                  const width = ((t.endTime - t.startTime) / duration) * 100;
                  return (
                    <div key={t.id} onClick={(e) => { e.stopPropagation(); setSelectedText(t.id); setActivePanel("text"); }} style={{
                      position: "absolute", left: `${left}%`, width: `${width}%`, height: "100%",
                      background: selectedText === t.id ? "#7c3aed55" : "#7c3aed33",
                      border: selectedText === t.id ? "1px solid #7c3aed" : "1px solid #7c3aed44",
                      borderRadius: 4, cursor: "pointer", display: "flex", alignItems: "center",
                      padding: "0 6px", overflow: "hidden"
                    }}>
                      <span style={{ fontSize: 9, color: "#c8ccd4", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        T: {t.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Audio tracks */}
            {audioTracks.map(track => (
              <div key={track.id} style={{
                height: 24, background: "#1a1c22", borderRadius: 4, position: "relative",
                marginBottom: 4, minWidth: `${100 * timelineZoom}%`, display: "flex", alignItems: "center", padding: "0 8px"
              }}>
                <span style={{ fontSize: 9, color: "#22c55e", fontWeight: 600 }}>
                  <Icon type="music" size={10} /> {track.name}
                </span>
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 8px", gap: 1, opacity: 0.2 }}>
                  {Array.from({ length: 80 }).map((_, i) => (
                    <div key={i} style={{
                      flex: 1, height: `${15 + Math.random() * 60}%`,
                      background: "#22c55e", borderRadius: 1, minWidth: 2
                    }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExport && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(8px)"
        }} onClick={() => !exporting && setShowExport(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            background: "#1a1c22", borderRadius: 16, padding: 32, width: 380,
            border: "1px solid #2a2d35"
          }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4, marginTop: 0, color: "#e4e6ea" }}>Export Video</h2>
            <p style={{ color: "#6b7080", fontSize: 13, marginBottom: 20 }}>
              Your browser will record the preview to export. Trimmed region: {formatTime((trimStart / 100) * duration)} — {formatTime((trimEnd / 100) * duration)}
            </p>
            {exporting ? (
              <div>
                <div style={{ height: 6, background: "#2a2d35", borderRadius: 3, overflow: "hidden", marginBottom: 12 }}>
                  <div style={{
                    height: "100%", width: `${exportProgress}%`,
                    background: "linear-gradient(90deg, #00d4ff, #7c3aed)",
                    transition: "width 0.3s", borderRadius: 3
                  }} />
                </div>
                <p style={{ color: "#8a8f98", fontSize: 12, textAlign: "center" }}>
                  {exportProgress < 100 ? `Recording... ${Math.round(exportProgress)}%` : "Processing..."}
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setShowExport(false)} style={{
                  flex: 1, padding: "10px", background: "#2a2d35", border: "none", borderRadius: 8,
                  color: "#8a8f98", cursor: "pointer", fontSize: 13, fontWeight: 600
                }}>Cancel</button>
                <button onClick={async () => {
                  setExporting(true);
                  setExportProgress(0);
                  const v = videoRef.current;
                  const startT = (trimStart / 100) * duration;
                  const endT = (trimEnd / 100) * duration;
                  const totalDur = endT - startT;

                  const canvas = document.createElement("canvas");
                  canvas.width = v.videoWidth || 1280;
                  canvas.height = v.videoHeight || 720;
                  const ctx = canvas.getContext("2d");
                  const stream = canvas.captureStream(30);

                  try {
                    const audioCtx = new AudioContext();
                    const source = audioCtx.createMediaElementSource(v);
                    const dest = audioCtx.createMediaStreamDestination();
                    source.connect(dest);
                    source.connect(audioCtx.destination);
                    dest.stream.getAudioTracks().forEach(t => stream.addTrack(t));
                  } catch (e) {}

                  const recorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp9" });
                  const chunks = [];
                  recorder.ondataavailable = e => chunks.push(e.data);
                  recorder.onstop = () => {
                    const blob = new Blob(chunks, { type: "video/webm" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "freecut_export.webm";
                    a.click();
                    URL.revokeObjectURL(url);
                    setExporting(false);
                    setShowExport(false);
                  };

                  v.currentTime = startT;
                  await new Promise(r => v.addEventListener("seeked", r, { once: true }));
                  recorder.start();
                  v.play();

                  const drawFrame = () => {
                    if (v.currentTime >= endT || v.paused) {
                      v.pause();
                      recorder.stop();
                      setExportProgress(100);
                      return;
                    }
                    ctx.filter = getFilterCSS();
                    ctx.drawImage(v, 0, 0, canvas.width, canvas.height);

                    textOverlays.forEach(t => {
                      if (v.currentTime >= t.startTime && v.currentTime <= t.endTime) {
                        ctx.save();
                        const sx = canvas.width / (previewRef.current?.offsetWidth || 1);
                        const sy = canvas.height / (previewRef.current?.offsetHeight || 1);
                        ctx.font = `${t.italic ? "italic " : ""}${t.bold ? "bold " : ""}${t.fontSize * sx}px ${t.font}`;
                        ctx.fillStyle = t.color;
                        ctx.globalAlpha = t.opacity;
                        if (t.shadow) { ctx.shadowColor = "rgba(0,0,0,0.8)"; ctx.shadowBlur = 8 * sx; }
                        ctx.fillText(t.text, (t.x / 100) * canvas.width, (t.y / 100) * canvas.height);
                        ctx.restore();
                      }
                    });

                    setExportProgress(((v.currentTime - startT) / totalDur) * 100);
                    requestAnimationFrame(drawFrame);
                  };
                  requestAnimationFrame(drawFrame);
                }} style={{
                  flex: 1, padding: "10px", background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
                  border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700
                }}><Icon type="download" size={14} /> Export</button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none; width: 14px; height: 14px; background: #00d4ff;
          border-radius: 50%; cursor: pointer; border: 2px solid #111318;
        }
        input[type="range"]::-moz-range-thumb {
          width: 14px; height: 14px; background: #00d4ff;
          border-radius: 50%; cursor: pointer; border: 2px solid #111318;
        }
        select { cursor: pointer; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2d35; border-radius: 3px; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
