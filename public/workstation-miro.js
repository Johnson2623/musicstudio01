// =========================================================================
  // Joan Miró 216 Web-Safe Colors UX Layer (100% Preserves Core v33)
  // =========================================================================
  (function initMiroWebSafeGuidance() {
    const STEP_COLORS = {
      1: "#CC3333", // Web-Safe Miró Vermilion Red
      2: "#3366CC", // Web-Safe Miró Cobalt Blue
      3: "#FFCC33", // Web-Safe Miró Cadmium Yellow
      4: "#FF6633", // Web-Safe Miró Terracotta Orange
      5: "#339966"  // Web-Safe Miró Emerald Green
    };

    function applyStepColorAccent(stepNum) {
      const color = STEP_COLORS[stepNum] || STEP_COLORS[1];
      document.documentElement.style.setProperty("--step-color", color);
      document.querySelectorAll(".mobile-dot").forEach(d => {
        d.classList.toggle("active", Number(d.dataset.mstep) === stepNum);
      });
    }

    window.toggleMiroTheme = function() {
      const isSand = document.body.classList.toggle("sand-miro");
      localStorage.setItem("music_ws_v33_miro_websafe_theme_v8", isSand ? "sand" : "night");
      const btn = document.getElementById("themeToggleBtn");
      if (btn) btn.textContent = isSand ? "星夜米羅" : "🏜️ 暖沙畫布";
      if (typeof showToast === "function") {
        showToast(isSand ? "🏜️ 已切換為網路安全色「暖沙畫布」(#CCCC99)" : "🌙 已切換為網路安全色「星夜米羅」(#000033)");
      }
    };

    // 啟動內定為「🏜️ 暖沙畫布」，僅在使用者手動切換並儲存為 night 時才改為星夜米羅
    if (localStorage.getItem("music_ws_v33_miro_websafe_theme_v8") === "night") {
      document.body.classList.remove("sand-miro");
      const btn = document.getElementById("themeToggleBtn");
      if (btn) btn.textContent = "🏜️ 暖沙畫布";
    } else {
      document.body.classList.add("sand-miro");
      const btn = document.getElementById("themeToggleBtn");
      if (btn) btn.textContent = "星夜米羅";
    }

    window.quickCopyStylePrompt = function() {
      if (typeof buildSunoStylePrompt !== "function") return;
      navigator.clipboard.writeText(buildSunoStylePrompt()).then(() => {
        if (typeof showToast === "function") showToast("📋 已複製目前 Style 風格提示詞！");
      });
    };

    if (typeof window.goStep === "function") {
      const _origGoStep = window.goStep;
      window.goStep = function(stepNum) {
        _origGoStep(stepNum);
        applyStepColorAccent(state.step);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    if (typeof window.drawWaveformCanvas === "function") {
      window.drawWaveformCanvas = function() {
        const canvas = document.getElementById("waveformCanvas");
        if (!canvas || !uploadedAudio.peaks.length) return;
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(300, rect.width * dpr);
        canvas.height = 82 * dpr;
        const ctx = canvas.getContext("2d");
        ctx.scale(dpr, dpr);

        const w = rect.width || 600;
        const h = 82;
        ctx.clearRect(0, 0, w, h);

        const peaks = uploadedAudio.peaks;
        const barW = w / peaks.length;
        const palette = ["#CC3333", "#FFCC33", "#3366CC", "#339966"];
        peaks.forEach((p, idx) => {
          const barH = Math.max(4, p * (h - 12));
          const x = idx * barW;
          const y = (h - barH) / 2;
          ctx.fillStyle = palette[idx % palette.length];
          ctx.fillRect(x + 1, y, Math.max(2, barW - 2), barH);
        });
      };
    }

    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        if (typeof closeMobileSelectSheet === "function") closeMobileSelectSheet();
        if (typeof closeJsonModal === "function") closeJsonModal();
        if (typeof closeGuideModal === "function") closeGuideModal();
      } else if (e.altKey && e.key === "ArrowRight") {
        e.preventDefault();
        if (typeof goStep === "function") goStep(state.step + 1);
      } else if (e.altKey && e.key === "ArrowLeft") {
        e.preventDefault();
        if (typeof goStep === "function") goStep(state.step - 1);
      }
    });


    // =========================================================================
    // Output Prompt English Translation & Restore Chinese (Online + Offline)
    // =========================================================================
    const _outputOriginals = {};

    const MUSIC_ZH_EN_DICT = [
      // Eras & Aesthetics
      ["1980–1990年代黃金時代電影敘事抒情美學", "1980s-1990s Golden Era Cinematic Narrative Ballad Aesthetic"],
      ["1980–1990年代黃金時代電影敘事美學", "1980s-1990s Golden Era Cinematic Narrative Aesthetic"],
      ["2020年代東方新國風跨界 R&B 都會美學", "2020s Modern Neo-Chinese Guofeng Urban R&B Aesthetic"],
      ["2023–2026 四代／五代 K-Pop 暗黑賽博史詩舞曲美學", "2023-2026 4th/5th-Gen K-Pop Dark Cyber Epic Dance Aesthetic"],
      ["1990年代末 Y2K 復古千禧年＋現代 UK Garage 清新美學", "Late-1990s Y2K Retro + Modern UK Garage Fresh Aesthetic"],
      ["1980年代復古未來主義 Synth-Pop／現代 Billboard 舞曲美學", "1980s Retro-Futuristic Synth-Pop / Modern Billboard Dance Aesthetic"],
      ["2020年代當代另類 R&B 與 70年代復古靈魂樂融合美學", "2020s Alternative R&B & 1970s Retro Soul Fusion Aesthetic"],
      ["19世紀晚期浪漫主義交響與鋼琴協奏曲輝煌美學", "Late 19th-Century Romantic Symphonic & Piano Concerto Aesthetic"],
      ["18世紀巴洛克時期宮廷室內樂與複音對位建築美學", "18th-Century Baroque Court Chamber & Polyphonic Counterpoint Aesthetic"],
      // Time signatures & grooves
      ["4/4 拍（Rubato 彈性律動）", "4/4 Time (Expressive Rubato)"],
      ["4/4 拍（R&B 切分律動）", "4/4 Time (R&B Syncopated Groove)"],
      ["4/4 拍（Four-on-the-Floor＋Trap 切換）", "4/4 Time (Four-on-the-Floor + Trap Switch)"],
      ["4/4 拍（UK Garage 2-Step 碎拍）", "4/4 Time (UK Garage 2-Step Breakbeat)"],
      ["4/4 拍（Disco-Pop 律動）", "4/4 Time (Disco-Pop Groove)"],
      ["4/4 拍（慵懶 Swing 搖擺感）", "4/4 Time (Laid-back Swing)"],
      ["3/4 拍 或 4/4 拍（Adagio 慢板彈性速度）", "3/4 or 4/4 Time (Adagio Tempo Rubato)"],
      ["4/4 拍（Allegro 活力規律律動）", "4/4 Time (Allegro Motoric Rhythm)"],
      ["4/4 拍", "4/4 Time"], ["3/4 拍", "3/4 Time"],
      ["延遲後拍（Laid-back）＋副歌前微漸慢（Ritardando）", "Laid-back Pocket + Subtle Pre-Chorus Ritardando"],
      ["高度自由的浪漫派彈性速度（Tempo Rubato）與呼吸漸慢", "Expressive Romantic Tempo Rubato with Breathing Ritardando"],
      ["精準恆定的巴洛克機械律動（Motoric Rhythm）與清晰節拍重音", "Precise Baroque Motoric Rhythm with Crisp Metrical Accents"],
      // Keys & Harmony
      ["B 大調轉關係小調（Modal Mixture）", "B Major to Relative Minor (Modal Mixture)"],
      ["D 宮調式（五聲音階＋九和弦潤色）", "D Gong Pentatonic Mode with 9th Chord Extensions"],
      ["F# 弗里吉亞調式（Phrygian Dominant）", "F# Phrygian Dominant Mode"],
      ["A 大調／F# 小調（爵士七和弦與九和弦循環）", "A Major / F# Minor (Jazz 7th & 9th Chord Loop)"],
      ["F 小調（F Minor 經典四和弦 vi-IV-I-V 變體）", "F Minor (Classic Four-Chord Variation)"],
      ["Eb 大調（Maj7 / Min11 豐富延伸和弦）", "Eb Major (Rich Maj7 / Min11 Extended Chords)"],
      ["C# 小調轉 Db 大調（半音階轉調與減七和弦）", "C# Minor to Db Major (Chromatic Modulation & Diminished 7th)"],
      ["D 小調（嚴謹對位法與數字低音 Basso Continuo）", "D Minor (Strict Counterpoint & Basso Continuo)"],
      ["大調底色轉關係小調", "Major to Relative Minor Modulation"],
      ["屬七和弦懸疑解決", "Dominant 7th Tension & Resolution"],
      ["半音階和聲遊走", "Chromatic Harmony Movement"],
      ["減七和弦戲劇張力", "Diminished 7th Dramatic Tension"],
      ["拿坡里六和弦（Neapolitan 6th）", "Neapolitan 6th Chord"],
      ["關係大調輝煌轉折", "Grand Relative Major Shift"],
      ["卡農與賦格對位（Fugue）", "Canon & Fugue Counterpoint"],
      ["皮卡第三度終止式", "Picardy Third Cadence"],
      // Melody & Moods
      ["主歌級進低迴（Stepwise）＋副歌大六度／八度戲劇跳進", "Stepwise Low Verse + Dramatic Major 6th/Octave Chorus Leap"],
      ["綿延不絕的歌唱性寬廣長線條（Cantabile）與深情八度大跳", "Sweeping Cantabile Long Lines with Passionate Octave Leaps"],
      ["深沉哀婉", "Deeply Melancholic"], ["懷舊電影感", "Nostalgic Cinematic"],
      ["克制深情", "Restrained Affection"], ["宿命感", "Fateful Drama"],
      ["詩意唯美", "Poetic & Aesthetic"], ["雅緻微涼", "Elegant & Cool"],
      ["古今交錯", "Timeless East-Meets-Modern"], ["細膩含蓄", "Delicate & Subtle"],
      ["霸氣自信", "Fierce & Confident"], ["未來賽博感", "Futuristic Cyberpunk"],
      ["戲劇反轉", "Dramatic Twist"], ["高能量爆發", "High-Energy Explosive"],
      ["青春悸動", "Youthful Flutter"], ["Y2K 復古夢幻", "Y2K Retro Dreamy"],
      ["輕盈通透", "Airy & Transparent"], ["清新微甜", "Fresh & Sweet"],
      ["午夜馳騁", "Midnight Drive"], ["復古摩登", "Retro Modern"],
      ["微醺狂歡", "Euphoric Nightlife"], ["都會浪漫", "Urban Romance"],
      ["慵懶性感", "Sultry & Laid-back"], ["深夜告白", "Late-Night Confession"],
      ["真摯靈魂", "Soulful & Sincere"], ["微醺放鬆", "Mellow & Relaxed"],
      ["史詩悲壯", "Epic & Tragic"], ["深邃詩意", "Profoundly Poetic"],
      ["戲劇衝突", "Dramatic Conflict"], ["崇高輝煌", "Sublime & Majestic"],
      ["莊嚴理性", "Solemn & Structured"], ["建築般精密", "Architecturally Precise"],
      ["莊重輝煌", "Grand & Noble"], ["靈動跳躍", "Lively & Agile"],
      // Vocals & Lead Instruments
      ["女中低音（Contralto）絲絨胸聲＋延遲顫音", "Velvety Contralto Chest Voice + Delayed Vibrato"],
      ["獨奏小提琴（深情揉弦與滑音）＆ 史坦威平台鋼琴", "Solo Violin (Expressive Vibrato & Portamento) & Steinway Grand Piano"],
      ["史坦威平台鋼琴獨奏 ＆ 全編制交響弦樂團", "Solo Steinway Grand Piano & Full Symphonic String Orchestra"],
      ["大鍵琴（Harpsichord）＆ 巴洛克小提琴獨奏", "Harpsichord & Solo Baroque Violin"],
      ["連奏長線條（Legato）＋句尾漸弱（Morendo）呼吸感", "Smooth Legato Phrasing + Expressive Morendo Fade"],
      ["鋼琴深沉踏板共鳴與瀑布式琶音 ＋ 弦樂全弓深情揉弦（Espressivo）", "Deep Piano Pedal Resonance & Cascading Arpeggios + Expressive Full-Bow Strings"],
      ["長笛與大提琴在人聲／主旋律句尾進行對位應答", "Flute & Cello Counterpoint Responses at Phrase Endings"],
      ["法國號與雙簧管在鋼琴與弦樂主旋律之間進行英雄式與哀婉式對位", "French Horn & Oboe Heroic/Lyrical Counterpoint against Piano & Strings"],
      // Instruments
      ["原聲平台鋼琴", "Acoustic Grand Piano"], ["史坦威平台鋼琴獨奏", "Solo Steinway Grand Piano"],
      ["獨奏小提琴（滑音）", "Solo Violin (Portamento)"], ["大型弦樂群", "Lush Symphonic Strings"],
      ["全編制交響弦樂團", "Full Symphonic String Orchestra"], ["室內弦樂團", "Chamber String Ensemble"],
      ["長笛（句尾點綴）", "Flute Accents"], ["爵士鼓（吊鈸滾奏）", "Acoustic Drum Kit (Cymbal Swells)"],
      ["溫暖電貝斯", "Warm Electric Bass"], ["古箏輪指", "Guzheng Tremolo"],
      ["竹笛／簫", "Bamboo Flute (Dizi/Xiao)"], ["電鋼琴 Rhodes", "Fender Rhodes Electric Piano"],
      ["808 次低音", "808 Sub Bass"], ["現代 R&B 鼓組", "Modern R&B Drums"],
      ["原聲木吉他", "Acoustic Guitar"], ["法國號（French Horn）", "French Horn"],
      ["雙簧管（Oboe 哀婉獨奏）", "Expressive Solo Oboe"], ["定音鼓（Timpani 滾奏）", "Timpani Rolls"],
      ["豎琴琶音", "Harp Arpeggios"], ["大鍵琴（Harpsichord）", "Harpsichord"],
      ["巴洛克小提琴獨奏", "Solo Baroque Violin"], ["大提琴數字低音", "Cello Basso Continuo"],
      ["低音管（Bassoon）", "Bassoon"], ["超鋸齒波合成器（Supersaw）", "Supersaw Synth"],
      ["失真 808 重低音", "Distorted 808 Bass"], ["UK Garage 碎拍鼓組", "UK Garage 2-Step Drums"],
      ["放克電貝斯", "Funk Electric Bass"],
      // Bass, Density & Mixing
      ["溫暖電貝斯長音支撐 ＋ 吊鈸滾奏與輕刷軍鼓", "Warm Sustained Electric Bass + Cymbal Swells & Brushed Snare"],
      ["低音大提琴深沉撥奏與長音 ＋ 定音鼓（Timpani）戲劇性滾奏與鈸擊", "Deep Contrabass Pizzicato & Sustain + Dramatic Timpani Rolls & Cymbals"],
      ["前奏稀疏（2軌）→ 主歌中度（4軌）→ 副歌滿編（8軌）", "Sparse Intro (2 tracks) -> Medium Verse (4 tracks) -> Full Chorus (8 tracks)"],
      ["從獨奏鋼琴與單簧管（2聲部）層層疊加至完整 60 人交響樂團齊奏", "Building from Solo Piano & Clarinet to Full 60-Piece Symphonic Tutti"],
      ["80–90年代類比盤帶暖聲＋板式殘響（Plate Reverb）", "80s-90s Warm Analog Tape + Lush Plate Reverb"],
      ["維也納金色大廳自然堂音（Concert Hall Natural Acoustic）", "Vienna Musikverein Natural Concert Hall Acoustics"],
      ["歐洲古教堂／巴洛克宮廷室內樂自然殘響", "European Historic Hall / Baroque Chamber Natural Reverb"],
      ["人聲／主奏居中貼耳，弦樂群左右極寬包覆，木管偏右點綴", "Centered Intimate Lead, Wide Panoramic Strings, Woodwinds Panned Right"],
      ["標準交響樂團舞台擺位（第一小提琴左、大提琴右、銅管打擊居中後方）", "Standard Orchestral Stage Imaging (Violins Left, Cellos Right, Brass/Percussion Center-Rear)"],
      ["寬動態範圍（pp 細語至 ff 管弦齊奏，約 14 dB 落差）", "Wide Dynamic Range (pp Whisper to ff Orchestral Tutti, ~14 dB)"],
      ["極致交響動態跨度（ppp 極弱耳語至 fff 全樂團轟鳴，超過 22 dB）", "Extreme Symphonic Dynamic Span (ppp Whisper to fff Full Tutti, 22+ dB)"],
      // Song Form & Structural Labels
      ["前奏 Intro（小提琴悲歌）", "Intro (Elegiac Solo Violin)"],
      ["前奏 Intro（氛圍開場）", "Intro (Atmospheric Opening)"],
      ["主歌 A1（低音敘事對仗）", "Verse A1 (Low-Register Narrative)"],
      ["主歌 A2（情緒累積）", "Verse A2 (Emotional Build-Up)"],
      ["導歌 Pre-Chorus（情緒懸吊）", "Pre-Chorus (Tension Suspension)"],
      ["副歌 B1（高音八度跳進）", "Chorus B1 (Soaring Octave Leap)"],
      ["副歌 B2（全弦樂張力）", "Chorus B2 (Full Strings Climax)"],
      ["副歌再現 B'（漸弱收束）", "Chorus Reprise B' (Decrescendo)"],
      ["間奏 Interlude", "Interlude"],
      ["尾奏 Outro", "Outro"],
      ["序奏 Introduzione（低音弦樂陰鬱鋪陳）", "Introduzione (Dark Low-Strings Opening)"],
      ["呈示部第一主題（抒情長線條旋律）", "Exposition Theme 1 (Lyrical Cantabile Melody)"],
      ["發展部 Development（半音轉調與對位衝突）", "Development (Chromatic Modulation & Counterpoint Conflict)"],
      ["華彩樂段 Cadenza（獨奏炫技爆發）", "Virtuoso Solo Cadenza"],
      ["再現部 Recapitulation（全樂團輝煌齊奏）", "Recapitulation (Grand Full-Orchestra Tutti)"],
      ["尾聲 Coda（漸弱歸於寧靜）", "Coda (Fading into Serenity)"],
      ["前奏", "Intro"], ["主歌", "Verse"], ["導歌", "Pre-Chorus"], ["副歌", "Chorus"],
      ["間奏", "Interlude"], ["橋段", "Bridge"], ["尾奏", "Outro"], ["序奏", "Introduction"],
      ["發展部", "Development"], ["再現部", "Recapitulation"], ["華彩樂段", "Cadenza"], ["尾聲", "Coda"],
      // Misc common words
      ["主題分類與靈感關鍵詞：", "Theme & Inspiration Keywords: "],
      ["自然與宇宙", "Nature & Cosmos"], ["神話與史詩", "Myth & Epic"],
      ["內心與哲思", "Inner Philosophy"], ["舞曲與宮廷", "Dance & Court"],
      ["都會夜色", "Urban Night"], ["離別記憶", "Farewell & Memory"],
      ["古典詩意", "Classical Poetics"], ["人生感悟", "Life Reflections"],
      ["、", ", "], ["（", " ("], ["）", ")"], ["｜", " | "], ["＋", " + "], ["＆", " & "], ["→", " -> "]
    ];

    function offlineTranslateMusicText(text) {
      let out = text;
      MUSIC_ZH_EN_DICT.forEach(([zh, en]) => {
        if (out.includes(zh)) {
          out = out.split(zh).join(en);
        }
      });
      return out.replace(/\s{2,}/g, " ").replace(/ \n/g, "\n").trim();
    }
    window.offlineTranslateMusicText = offlineTranslateMusicText;

    window.translateOutputBox = async function(boxId) {
      const box = document.getElementById(boxId);
      const btn = document.getElementById("btnTrans-" + boxId);
      if (!box) return;

      const currentText = box.textContent || "";
      if (!_outputOriginals[boxId]) {
        _outputOriginals[boxId] = currentText;
      }
      const sourceText = _outputOriginals[boxId];
      const divider = "----------------------------------------";
      const splitOnlyAboveDivider = (boxId === "fullOutputBox" && sourceText.includes(divider));

      let textToTranslate = sourceText;
      let preservedSuffix = "";
      if (splitOnlyAboveDivider) {
        const divIdx = sourceText.indexOf(divider);
        textToTranslate = sourceText.slice(0, divIdx).trimEnd();
        preservedSuffix = "\n" + sourceText.slice(divIdx);
      }

      const apiKey = (uploadedAudio.geminiApiKey || "").trim();

      if (apiKey) {
        if (btn) { btn.disabled = true; btn.textContent = "⏳ 翻譯中..."; }
        try {
          const selectedModel = uploadedAudio.geminiModel || "gemini-3-flash-preview";
          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const prompt = `You are a professional music producer and translator for Suno/Udio AI music prompts. Translate ALL Chinese text in the following music prompt/blueprint into concise, natural, idiomatic English music-production terminology. Preserve all formatting, line breaks, section brackets, pipe separators (|), BPM numbers, and musical keys. Output ONLY the translated English text without any markdown code fences or commentary:\n\n${textToTranslate}`;

          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.2 }
            })
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          const translated = (data.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
          if (!translated) throw new Error("Empty response");
          box.textContent = translated + preservedSuffix;
          if (typeof showToast === "function") {
            showToast(splitOnlyAboveDivider
              ? "🌐 已透過 Gemini AI 翻譯分隔線以上內容為英文（分隔線以下保留原輸出）"
              : "🌐 已透過 Gemini AI 翻譯為英文！");
          }
        } catch (err) {
          box.textContent = offlineTranslateMusicText(textToTranslate) + preservedSuffix;
          if (typeof showToast === "function") {
            showToast(splitOnlyAboveDivider
              ? "🌐 API 忙碌，已離線翻譯分隔線以上內容（分隔線以下保留原輸出）"
              : "🌐 API 忙碌，已使用離線音樂詞庫翻譯為英文");
          }
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = (boxId === "fullOutputBox") ? "🌐 Style of Music翻譯為英文" : "🌐 翻譯為英文"; }
        }
      } else {
        box.textContent = offlineTranslateMusicText(textToTranslate) + preservedSuffix;
        if (typeof showToast === "function") {
          showToast(splitOnlyAboveDivider
            ? "🌐 已將分隔線以上翻譯為英文（分隔線以下保留原輸出）"
            : "🌐 已使用內建音樂詞庫翻譯為英文（填入 API Key 可享 AI 全文潤譯）");
        }
      }
    };

    window.restoreChineseOutputBox = function(boxId) {
      const box = document.getElementById(boxId);
      if (!box) return;
      if (_outputOriginals[boxId]) {
        box.textContent = _outputOriginals[boxId];
      } else if (boxId === "stylePromptBox" && typeof buildSunoStylePrompt === "function") {
        box.textContent = buildSunoStylePrompt();
      } else if (boxId === "fullOutputBox" && typeof buildFullDeliverableText === "function") {
        box.textContent = buildFullDeliverableText();
      }
      if (typeof showToast === "function") showToast("↩️ 已恢復為中文原版內容");
    };

    // Keep a persistent reference to #dnaSummaryBox so innerHTML updates can never destroy it
    const _dnaBoxRef = document.getElementById("dnaSummaryBox");

    // Relocate "🧬 即時音樂元素快照" (#dnaSummaryBox) below "主題靈感庫" on mobile (<= 1024px)
    function relocateDnaSummaryBox() {
      const dnaBox = _dnaBoxRef || document.getElementById("dnaSummaryBox");
      const sidebar = document.querySelector(".sidebar");
      if (!dnaBox || !sidebar) return;

      const isMobile = window.innerWidth <= 1024;
      if (isMobile) {
        const slot = document.getElementById("mobileDnaSlot");
        if (slot) {
          dnaBox.style.marginTop = "0";
          slot.appendChild(dnaBox);
        } else {
          const panel = document.getElementById("panelContent");
          const footer = panel ? panel.querySelector(".panel-footer") : null;
          if (panel && footer) {
            dnaBox.style.marginTop = "16px";
            panel.insertBefore(dnaBox, footer);
          } else if (panel) {
            dnaBox.style.marginTop = "16px";
            panel.appendChild(dnaBox);
          }
        }
      } else {
        dnaBox.style.marginTop = "";
        if (dnaBox.parentElement !== sidebar) {
          sidebar.appendChild(dnaBox);
        }
      }
    }

    // Reset cached originals & rescue/relocate #dnaSummaryBox whenever panel re-renders
    if (typeof window.renderPanel === "function") {
      const _origRenderPanel = window.renderPanel;
      window.renderPanel = function() {
        const dnaBox = _dnaBoxRef || document.getElementById("dnaSummaryBox");
        const sidebar = document.querySelector(".sidebar");
        if (dnaBox && sidebar && dnaBox.parentElement !== sidebar) {
          sidebar.appendChild(dnaBox);
        }
        delete _outputOriginals.stylePromptBox;
        delete _outputOriginals.fullOutputBox;
        _origRenderPanel();
        relocateDnaSummaryBox();
      };
    }

    window.addEventListener("resize", relocateDnaSummaryBox);
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", relocateDnaSummaryBox);
    } else {
      relocateDnaSummaryBox();
    }

    
    // =========================================================================
    // Mobile-Only UX Optimizations (<= 640px; Desktop > 640px Untouched)
    // =========================================================================
    window.toggleMobileUtilityMenu = function() {
      const actions = document.getElementById("utilityActions");
      const btn = document.getElementById("mobileMenuToggle");
      if (!actions || !btn) return;
      const isOpen = actions.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.textContent = isOpen ? "✕ 收合" : "☰ 選單";
    };

    function enhanceMobilePanelUX() {
      const isPhone = window.innerWidth <= 640;

      // A. Make #dnaSummaryBox collapsible on mobile (default collapsed to save vertical space)
      const dnaBox = _dnaBoxRef || document.getElementById("dnaSummaryBox");
      if (dnaBox) {
        const titleEl = dnaBox.querySelector(".dna-summary-title");
        if (titleEl && !titleEl.dataset.accBound) {
          titleEl.dataset.accBound = "1";
          titleEl.classList.add("mobile-acc-header");
          const ind = document.createElement("span");
          ind.className = "mobile-acc-indicator";
          ind.textContent = "展開 ▾";
          titleEl.appendChild(ind);
          titleEl.addEventListener("click", function() {
            if (window.innerWidth > 640) return;
            const collapsed = dnaBox.classList.toggle("mobile-acc-collapsed");
            ind.textContent = collapsed ? "展開 ▾" : "收合 ▴";
          });
          if (isPhone) {
            dnaBox.classList.add("mobile-acc-collapsed");
          }
        }
        if (!isPhone) {
          dnaBox.classList.remove("mobile-acc-collapsed");
        }
      }

      // B. Make heavy secondary info-cards collapsible on mobile (e.g., Article-to-Lyrics studio)
      const panel = document.getElementById("panelContent");
      if (!panel) return;
      panel.querySelectorAll(".info-card").forEach(card => {
        const h4 = card.querySelector("h4");
        if (!h4) return;
        const headerWrap = h4.parentElement && h4.parentElement !== card ? h4.parentElement : h4;
        if (!headerWrap.dataset.accBound && (
          h4.textContent.includes("轉歌詞工作室") ||
          h4.textContent.includes("高階混音") ||
          h4.textContent.includes("原曲風格定位")
        )) {
          headerWrap.dataset.accBound = "1";
          headerWrap.classList.add("mobile-acc-header");
          const ind = document.createElement("span");
          ind.className = "mobile-acc-indicator";
          ind.textContent = "展開 ▾";
          headerWrap.appendChild(ind);
          headerWrap.addEventListener("click", function(e) {
            if (window.innerWidth > 640) return;
            if (e.target.tagName === "BUTTON") return;
            const collapsed = card.classList.toggle("mobile-acc-collapsed");
            ind.textContent = collapsed ? "展開 ▾" : "收合 ▴";
          });
          if (isPhone) {
            card.classList.add("mobile-acc-collapsed");
          }
        }
      });

      // C. Add "展開全文 / 收合預覽" button below each .code-box on mobile
      panel.querySelectorAll(".code-box").forEach(box => {
        if (box.nextElementSibling && box.nextElementSibling.classList.contains("mobile-code-expand-btn")) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-secondary mobile-code-expand-btn";
        btn.textContent = "⤢ 展開全文檢視";
        btn.addEventListener("click", function() {
          const expanded = box.classList.toggle("expanded-full");
          btn.textContent = expanded ? "⤡ 收合預覽高度" : "⤢ 展開全文檢視";
        });
        box.insertAdjacentElement("afterend", btn);
      });

      // D. Bind pure Black-on-White Mobile Dropdown Sheet to every <select> in the app
      document.querySelectorAll("select").forEach(sel => {
        let trigger = sel.nextElementSibling;
        if (!trigger || !trigger.classList.contains("mobile-select-trigger")) {
          trigger = document.createElement("button");
          trigger.type = "button";
          trigger.className = "mobile-select-trigger";
          if (sel.style.flex) trigger.style.flex = sel.style.flex;
          if (sel.style.minWidth) trigger.style.minWidth = sel.style.minWidth;
          sel.classList.add("has-mobile-sheet");
          sel.insertAdjacentElement("afterend", trigger);
          trigger.addEventListener("click", function() {
            openMobileSelectSheet(sel, trigger);
          });
          sel.addEventListener("change", function() {
            syncMobileSelectTriggerLabel(sel, trigger);
          });
        }
        syncMobileSelectTriggerLabel(sel, trigger);
      });
    }

    function syncMobileSelectTriggerLabel(sel, trigger) {
      if (!sel || !trigger) return;
      const selectedOpt = sel.options[sel.selectedIndex];
      trigger.textContent = selectedOpt ? selectedOpt.textContent.trim() : "請選擇";
    }

    window.closeMobileSelectSheet = function() {
      const bd = document.getElementById("mobileSelectBackdrop");
      if (bd) bd.classList.remove("open");
    };

    function openMobileSelectSheet(sel, trigger) {
      const bd = document.getElementById("mobileSelectBackdrop");
      const titleEl = document.getElementById("mobileSelectSheetTitle");
      const listEl = document.getElementById("mobileSelectSheetList");
      if (!bd || !listEl) return;

      const sheetTitle = sel.getAttribute("aria-label") || sel.getAttribute("title") || "請選擇項目";
      if (titleEl) titleEl.textContent = sheetTitle;

      listEl.innerHTML = "";
      Array.from(sel.options).forEach((opt, idx) => {
        const itemBtn = document.createElement("button");
        itemBtn.type = "button";
        const isSel = (idx === sel.selectedIndex);
        itemBtn.className = "mobile-select-option" + (isSel ? " selected" : "");

        const labelSpan = document.createElement("span");
        labelSpan.textContent = opt.textContent.trim();
        itemBtn.appendChild(labelSpan);

        if (isSel) {
          const checkSpan = document.createElement("span");
          checkSpan.className = "mobile-select-check";
          checkSpan.textContent = "✓";
          itemBtn.appendChild(checkSpan);
        }

        itemBtn.addEventListener("click", function() {
          sel.selectedIndex = idx;
          sel.value = opt.value;
          syncMobileSelectTriggerLabel(sel, trigger);
          closeMobileSelectSheet();
          sel.dispatchEvent(new Event("change", { bubbles: true }));
        });
        listEl.appendChild(itemBtn);
      });

      bd.classList.add("open");
      // Scroll selected option into view
      const activeItem = listEl.querySelector(".mobile-select-option.selected");
      if (activeItem) {
        requestAnimationFrame(() => activeItem.scrollIntoView({ block: "center" }));
      }
    }

    // Hook enhanceMobilePanelUX into relocateDnaSummaryBox so it runs on every render & resize
    const _prevRelocate = relocateDnaSummaryBox;
    relocateDnaSummaryBox = function() {
      _prevRelocate();
      enhanceMobilePanelUX();
    };
    enhanceMobilePanelUX();

        applyStepColorAccent(1);
  })();
