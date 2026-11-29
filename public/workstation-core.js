// =========================================================================
  // 1. FOUR CORE MUSIC GENRE SYSTEMS & PRESETS
  // =========================================================================
  const GENRE_SYSTEMS = {
    mandopop: {
      id: "mandopop",
      icon: "🇹🇼",
      name: "華語流行經典",
      enName: "Mandopop",
      desc: "時代敘事抒情、R&B中國風、都會情歌",
      defaultTitle: "霓虹散場後",
      titlePool: [
        "霓虹散場後", "末班車的月台", "半杯冷掉的茶", "舊戲院的微光", "雨落台北城",
        "給十年前的信", "平行時空的你", "風吹過淡水河", "未寄出的明信片", "煙火熄滅之前"
      ],
      presets: [
        {
          id: "mando_ballad",
          label: "時代抒情大歌（大調轉關係小調）",
          eraAesthetics: "1980–1990年代黃金時代電影敘事抒情美學",
          bpm: 92, timeSignature: "4/4 拍（Rubato 彈性律動）",
          groovePocket: "延遲後拍（Laid-back）＋副歌前微漸慢（Ritardando）",
          keyHarmony: "B 大調轉關係小調（Modal Mixture）",
          chordProgression: "I - V/7 - vi - IV - ii7 - V7sus4 - V7",
          harmonyTags: ["大調底色轉關係小調", "屬七和弦懸疑解決", "1645 經典流行進行", "五聲化抒情轉音"],
          melodyContour: "主歌級進低迴（Stepwise）＋副歌大六度／八度戲劇跳進",
          moods: ["深沉哀婉", "懷舊電影感", "克制深情", "宿命感"],
          emotionalArc: "低吟壓抑 → 副歌八度爆發 → 尾奏留白餘韻",
          vocalStyle: "女中低音（Contralto）絲絨胸聲＋延遲顫音",
          vocalRange: "F#3 - E5（跨12度）",
          chestRatio: 82, reverbLevel: 65,
          vocalTechniques: "句尾延遲顫音（Delayed Vibrato）＋氣聲轉真聲過渡",
          vocalDiction: "字頭圓潤飽滿、母音拉長共鳴、語氣貼近敘事口吻",
          backingVocals: "副歌第二遍加入三度／六度溫暖女聲合音鋪底",
          leadInstrument: "獨奏小提琴（深情揉弦與滑音）＆ 史坦威平台鋼琴",
          playingArticulation: "連奏長線條（Legato）＋句尾漸弱（Morendo）呼吸感",
          counterMelody: "長笛與大提琴在主旋律句尾進行對位應答",
          instruments: ["原聲平台鋼琴", "獨奏小提琴（滑音）", "大型弦樂群", "長笛（句尾點綴）", "爵士鼓（吊鈸滾奏）", "溫暖電貝斯"],
          bassAndPercussion: "溫暖電貝斯長音支撐 ＋ 吊鈸滾奏與輕刷軍鼓",
          arrangementDensity: "前奏稀疏（2軌）→ 主歌中度（4軌）→ 副歌滿編（8軌）",
          mixingStyle: "80–90年代類比盤帶暖聲＋板式殘響（Plate Reverb）",
          stereoImaging: "主奏居中貼耳，弦樂群左右極寬包覆，木管偏右點綴",
          dynamicContrast: "寬動態範圍（pp 細語至 ff 管弦齊奏，約 14 dB 落差）",
          formStructure: ["前奏 Intro（小提琴悲歌）", "主歌 A1（低音敘事對仗）", "主歌 A2（情緒累積）", "副歌 B1（高音八度跳進）", "間奏 Interlude", "副歌 B2（全弦樂張力）", "副歌再現 B'（漸弱收束）", "尾奏 Outro"],
          sectionTimeline: "0:00 前奏8小節 → 0:24 主歌16小節 → 1:05 副歌16小節 → 1:48 間奏 → 2:10 副歌B2 → 3:05 尾奏",
          hookAndMotif: "前奏小提琴四音下行嘆息動機貫穿全曲過門",
          climaxDesign: "2:35 處升半音轉調＋全弦樂齊奏與定音鼓滾奏推向最高潮",
          lyricPattern: "主歌四字/三字對仗排比 ＋ 副歌長句抒情爆發（押韻：ou / ie / ang）",
          rhymeAndProsody: "主歌押 ie / ang 韻，副歌開口音（a / an）利於高音共鳴",
          sampleSeedLyrics: "踩不完 街燈明滅\n看不盡 人潮更迭\n喝不乾 昨夜微醺的咖啡\n\n我也曾 沉醉 在星光滿天\n像飛舞在夜空的蝴蝶\n我也曾 心碎 在轉身瞬間\n獨自走過微涼的長街"
        },
        {
          id: "mando_chinese_rnb",
          label: "新國風 R&B（五聲音階＋現代節拍）",
          eraAesthetics: "2020年代東方新國風跨界 R&B 都會美學",
          bpm: 84, timeSignature: "4/4 拍（R&B 切分律動）",
          groovePocket: "十六分音符微切分搖擺（16th-note Swing）＋808 滑音貼合",
          keyHarmony: "D 宮調式（五聲音階＋九和弦潤色）",
          chordProgression: "Imaj9 - vi7 - IVmaj7 - V13sus4 - iii7 - vi9",
          harmonyTags: ["中國五聲音階旋律", "當代 R&B 九和弦", "4-3-2-1 下行低音線", "古今跨界轉調"],
          melodyContour: "五聲音階級進繞樑＋戲曲腔調裝飾音滑轉",
          moods: ["詩意唯美", "雅緻微涼", "古今交錯", "細膩含蓄"],
          emotionalArc: "古箏清冷開場 → 主歌輕盈律動 → 副歌五聲華彩交織",
          vocalStyle: "氣聲 R&B 轉音（Melisma）＋戲曲韻味咬字",
          vocalRange: "A3 - F5",
          chestRatio: 55, reverbLevel: 55,
          vocalTechniques: "假音氣聲轉換（Falsetto Break）＋五聲音階快速轉音",
          vocalDiction: "古典詩詞韻腳輕盈點綴、尾音氣聲自然消散",
          backingVocals: "現代 R&B 密集三聲部和聲墊底＋遠景戲腔和鳴",
          leadInstrument: "古箏（輪指與泛音）＆ 竹笛（氣息感獨奏）",
          playingArticulation: "古箏左手按滑音揉弦 ＋ 電鋼琴輕柔切分和弦",
          counterMelody: "竹笛與原聲木吉他分解和弦在副歌間隙對答",
          instruments: ["古箏輪指", "竹笛／簫", "電鋼琴 Rhodes", "808 次低音", "現代 R&B 鼓組", "原聲木吉他"],
          bassAndPercussion: "深沉 808 次低音滑音 ＋ 顆粒感 Rimshot 邊擊節奏",
          arrangementDensity: "前奏極簡（古箏獨奏）→ 主歌中度（4軌）→ 副歌豐滿（7軌）",
          mixingStyle: "現代高清人聲貼耳混音＋古樂器立體聲場",
          stereoImaging: "人聲與 808 居中鎖定，古箏左右聲道泛音流動，竹笛偏左",
          dynamicContrast: "中高動態控制（mp 細膩敘事至 f 現代節拍律動，約 10 dB）",
          formStructure: ["前奏 Intro（古箏泛音）", "主歌 A1（輕快敘事）", "導歌 Pre-Chorus（弦樂鋪墊）", "副歌 B1（五聲高音鉤子）", "間奏（竹笛對話）", "副歌 B2", "尾奏 Outro"],
          sectionTimeline: "0:00 前奏4小節 → 0:12 主歌16小節 → 0:56 導歌8小節 → 1:18 副歌16小節 → 2:02 竹笛間奏",
          hookAndMotif: "古箏五聲音階泛音動機與副歌假音轉音 Hook 雙重呼應",
          climaxDesign: "末段副歌拔高八度轉音＋竹笛與現代鼓組齊鳴",
          lyricPattern: "古典意象融合現代口語（押韻：ian / ue / feng）",
          rhymeAndProsody: "押 ian / ue 細膩韻母，句尾保留呼吸留白空間",
          sampleSeedLyrics: "青石板 沾了微雨\n屋簷下 風鈴輕語\n翻開了 泛黃詩集第幾頁\n\n月光落 在你指尖\n像千年未變的誓言\n紅塵裡 誰又為誰留戀"
        }
      ],
      themeCategories: {
        "都會夜色": ["霓虹", "末班車", "微醺", "雨夜", "舊戲院", "街角咖啡", "路燈", "深夜廣播"],
        "離別記憶": ["散場", "老照片", "未寄出的信", "車站月台", "背影", "時光膠囊", "褪色", "重逢"],
        "古典詩意": ["青石板", "煙雨", "竹林", "明月", "長安", "折柳", "紙傘", "紅塵"],
        "人生感悟": ["倔強", "孤勇", "歲月", "微光", "成長", "釋懷", "奔赴", "初心"]
      }
    },

    kpop: {
      id: "kpop",
      icon: "🇰🇷",
      name: "韓國 K-Pop",
      enName: "Korean K-Pop",
      desc: "高能量舞曲、Y2K NewJeans風、Girl Crush、戲劇化轉調",
      defaultTitle: "NEON MIRAGE (신기루)（中文：霓虹海市蜃樓）",
      titlePool: [
        "NEON MIRAGE (신기루)（中文：霓虹海市蜃樓）",
        "VELVET POISON（中文：絲絨毒藥）",
        "MIDNIGHT SEOUL (새벽 두 시)（中文：凌晨兩點的首爾）",
        "GLITCH HEART（中文：錯頻心跳）",
        "CYBER BUTTERFLY（中文：賽博蝴蝶）",
        "ECLIPSE PROTOCOL（中文：日蝕協定）",
        "SUGAR RUSH (달콤한 함정)（中文：甜蜜陷阱）",
        "AFTERGLOW 1999（中文：1999 餘暉）",
        "STARLIGHT ECHO (별빛의 메아리)（中文：星光回音）",
        "LOVE DIVE INTO YOU（中文：愛意潛入）"
      ],
      presets: [
        {
          id: "kpop_girlcrush",
          label: "Girl Crush / 暗黑史詩舞曲（EDM＋管弦重擊）",
          eraAesthetics: "2023–2026 四代／五代 K-Pop 暗黑賽博史詩舞曲美學",
          bpm: 128, timeSignature: "4/4 拍（Four-on-the-Floor＋Trap 切換）",
          groovePocket: "精準量化重拍（Hard Quantized）＋副歌 Anti-Drop 半速抽離",
          keyHarmony: "F# 弗里吉亞調式（Phrygian Dominant）",
          chordProgression: "i - bII - i - bvii - bVI - V7alt",
          harmonyTags: ["弗里吉亞異國半音張力", "Anti-Drop 極簡重低音", "Pre-Chorus 戲劇升調", "Dance Break 變拍衝擊"],
          melodyContour: "主歌低音饒舌切分 ＋ 導歌階梯式急升 ＋ 副歌洗腦單音 Hook",
          moods: ["霸氣自信", "未來賽博感", "戲劇反轉", "高能量爆發"],
          emotionalArc: "暗黑低音潛行 → 導歌急劇拉升 → Anti-Drop 反轉重擊 → 終極高音炸裂",
          vocalStyle: "高音 Belting 爆發＋冷豔態度 Rap＋多聲部和聲疊錄",
          vocalRange: "G3 - G5（含海豚音點綴）",
          chestRatio: 65, reverbLevel: 40,
          vocalTechniques: "強混聲高音 Belting ＋ 雙倍速切分 Rap ＋ 氣聲耳語對比",
          vocalDiction: "韓英雙語爆發性子音重擊（Punchy Consonants）",
          backingVocals: "四人／五人齊唱 Gang Vocals ＋ 高八度主唱 Ad-lib 疊錄",
          leadInstrument: "超鋸齒波合成器（Supersaw）＆ 史詩銅管齊奏",
          playingArticulation: "極致側鏈壓縮呼吸感（Sidechain Pumping）＋斷奏重擊",
          counterMelody: "高頻人聲切片（Vocal Chops）與撥弦合成器 Pluck 交錯",
          instruments: ["超鋸齒波合成器（Supersaw）", "失真 808 重低音", "工業風重擊鼓組", "史詩銅管齊奏", "撥弦合成器 Pluck", "人聲切片 Vocal Chops"],
          bassAndPercussion: "飽滿失真 808 次低音 ＋ 工業風金屬打擊與 Trap 滾奏 Hi-Hat",
          arrangementDensity: "前奏Hook（3軌）→ 導歌抽空（2軌）→ 副歌與Dance Break滿編（12軌）",
          mixingStyle: "高響度現代母帶壓縮（-6 LUFS）＋極寬立體聲合成器",
          stereoImaging: "808 與底鼓單聲道極致凝聚，Supersaw 合成器與人聲切片極寬環繞",
          dynamicContrast: "戲劇化段落反差（導歌極簡留白至 Dance Break 全頻轟炸，約 12 dB）",
          formStructure: ["前奏 Intro（標誌性音效 Hook）", "主歌 Verse 1（酷感低音）", "饒舌段 Rap Verse（高速切分）", "導歌 Pre-Chorus（情緒懸吊）", "副歌 Chorus（洗腦英文 Hook）", "舞蹈間奏 Dance Break（Half-time 重擊）", "高潮橋段 Bridge（主唱高音飆唱）", "終極副歌 Final Chorus"],
          sectionTimeline: "0:00 Intro 8小節 → 0:15 Verse/Rap 16小節 → 0:45 Pre-Chorus → 1:00 Chorus → 1:45 Dance Break → 2:15 Bridge 高音",
          hookAndMotif: "開場標誌性異國合成器 Riff 與副歌洗腦英文標題 Hook",
          climaxDesign: "Bridge 兩段式高音 Belting 接無伴奏停頓，瞬間引爆終極雙倍節奏副歌",
          lyricPattern: "韓文敘事主歌 ＋ 英文洗腦副歌 Hook ＋ 雙語節奏 Rap（A-A-B-B 韻腳）",
          rhymeAndProsody: "高頻爆破音節與英文雙音節 Hook 強烈押韻（tonight / borderline / dive in）",
          sampleSeedLyrics: "어둠 속에 번지는 spotlight\n숨길 수 없는 나의 borderline\n멈추지 마 더 깊이 dive in\n\n[Chorus]\nBreak the rules, feel the rush tonight\nWe're shining like a neon mirage\n빛나는 순간을 잡아봐\nNo turning back, we own the night"
        },
        {
          id: "kpop_y2k",
          label: "Y2K 復古輕快 / UK Garage 碎拍（NewJeans 風格）",
          eraAesthetics: "1990年代末 Y2K 復古千禧年＋現代 UK Garage 清新美學",
          bpm: 132, timeSignature: "4/4 拍（UK Garage 2-Step 碎拍）",
          groovePocket: "跳躍式 2-Step 切分碎拍（Syncopated Skip）＋輕盈前進感",
          keyHarmony: "A 大調／F# 小調（爵士七和弦與九和弦循環）",
          chordProgression: "IVmaj9 - iii7 - vi9 - ii7 - V13sus4",
          harmonyTags: ["Maj9 / Min9 夢幻爵士和弦", "2-Step 碎拍切分律動", "無壓力循環和聲", "清甜雙聲部齊唱"],
          melodyContour: "輕快流暢的五聲與七和弦音階跳躍，無厚重高音壓迫感",
          moods: ["青春悸動", "Y2K 復古夢幻", "輕盈通透", "清新微甜"],
          emotionalArc: "碎拍輕盈開場 → 青春少女敘事 → 副歌循環洗腦律動 → 夢幻漸弱尾奏",
          vocalStyle: "自然氣聲吟唱（Breathy Natural Vocal）＋無修飾清新和聲",
          vocalRange: "A3 - D5",
          chestRatio: 40, reverbLevel: 50,
          vocalTechniques: "純淨無刻意顫音的少女氣聲（Airy Head-Mix）＋輕巧滑音",
          vocalDiction: "韓英自然日常對話語氣，保留換氣聲增加親密貼耳感",
          backingVocals: "清新雙聲部齊唱（Unison Doubling）＋高八度氣聲疊合",
          leadInstrument: "夢幻電鋼琴 Rhodes ＆ 復古 FM 合成器貝斯",
          playingArticulation: "電鋼琴柔和延音和弦 ＋ 碎拍鼓組清脆閉合鈸（Closed Hi-Hat）",
          counterMelody: "清亮合唱電吉他（Chorus Guitar）與卡帶Lo-Fi音效點綴",
          instruments: ["UK Garage 碎拍鼓組", "夢幻電鋼琴 Rhodes", "復古 FM 合成器貝斯", "清亮合唱電吉他", "卡帶沙沙聲 Lo-Fi 質感"],
          bassAndPercussion: "彈性 FM 合成器次低音 ＋ 高速跳躍 UK Garage 2-Step 碎拍鼓點",
          arrangementDensity: "全程保持通透中低密度（4–6軌），留出充足空間給人聲與碎拍呼吸",
          mixingStyle: "自然動態溫潤混音＋90年代 R&B 復古空間感",
          stereoImaging: "人聲貼近中央，電鋼琴與合唱吉他溫暖包覆中景，碎拍鈸片左右跳動",
          dynamicContrast: "平滑流暢的律動起伏（mp 至 mf，保持輕鬆耐聽的動態曲線）",
          formStructure: ["前奏 Intro（碎拍鼓點進場）", "主歌 Verse 1", "副歌 Chorus 1（記憶點旋律）", "主歌 Verse 2", "副歌 Chorus 2", "橋段 Bridge（人聲清唱疊合）", "尾奏 Outro（漸弱碎拍）"],
          sectionTimeline: "0:00 Intro 8小節 → 0:14 Verse 16小節 → 0:43 Chorus 16小節 → 1:40 Bridge 清唱 → 2:10 Outro",
          hookAndMotif: "開場標誌性 2-Step 碎拍節奏型與副歌重複英文短句 Hook",
          climaxDesign: "Bridge 抽掉鼓組僅留多聲部清唱合音，隨後碎拍與 FM 貝斯溫柔回歸",
          lyricPattern: "韓英夾雜口語少女心事 ＋ 重複洗腦音節 Hook（如：Oh my, oh my）",
          rhymeAndProsody: "短促輕快的單音節英文韻腳與韓語母音自然銜接（breeze / freeze / more）",
          sampleSeedLyrics: "창문 너머 불어오는 breeze\n너의 이름만 떠올려도 freeze\n설레는 맘을 감출 수 없어\n\n[Chorus]\nTell me what you're waiting for\n두근거리는 heart beat more\n이 밤이 지나가기 전에\n너에게 달려갈게 right now"
        }
      ],
      themeCategories: {
        "Y2K 青春悸動": ["心動訊號", "首爾凌晨", "耳機分享", "復古相機", "汽水氣泡", "夏夜操場", "秘密日記"],
        "賽博未來感": ["全息投影", "霓虹幻影", "數據風暴", "引力失重", "午夜超跑", "鏡像迷宮", "覺醒"],
        "自信魅力": ["聚光燈", "皇冠", "無所畏懼", "打破規則", "紅毯", "致命吸引", "主場"],
        "夢幻暗黑": ["月蝕", "黑天鵝", "玫瑰荊棘", "午夜鐘聲", "迷霧森林", "水晶球", "催眠"]
      }
    },

    uspop: {
      id: "uspop",
      icon: "🇺🇸",
      name: "美國流行音樂",
      enName: "US Pop & R&B",
      desc: "Billboard 冠軍流行、80s Synth-Pop、當代 R&B、民謠流行",
      defaultTitle: "CHASING CALIFORNIA LIGHTS",
      titlePool: [
        "CHASING CALIFORNIA LIGHTS", "VELVET HIGHWAY", "3AM IN BROOKLYN", "PAPER CROWN",
        "ELECTRIC SUMMER", "GHOST IN THE STEREO", "GOLDEN HOUR DRIVE", "STATIC & GOLD"
      ],
      presets: [
        {
          id: "uspop_synth",
          label: "80s 復古合成器流行（The Weeknd / Dua Lipa 風）",
          eraAesthetics: "1980年代復古未來主義 Synth-Pop／現代 Billboard 舞曲美學",
          bpm: 118, timeSignature: "4/4 拍（Disco-Pop 律動）",
          groovePocket: "穩健四四拍舞曲推進（Driving Four-on-the-Floor）＋八度跳躍放克律動",
          keyHarmony: "F 小調（F Minor 經典四和弦 vi-IV-I-V 變體）",
          chordProgression: "i - bVI - bIII - bVII（Fm - Db - Ab - Eb）",
          harmonyTags: ["I-V-vi-IV 冠軍四和弦", "80s 類比合成器琶音", "八度跳躍放克貝斯", "副歌大開大闔和聲"],
          melodyContour: "主歌中音域緊湊敘事 ＋ 副歌高音域寬廣長線條爆發",
          moods: ["午夜馳騁", "復古摩登", "微醺狂歡", "都會浪漫"],
          emotionalArc: "類比合成器夜色鋪陳 → 導歌鼓點推進 → 副歌霓虹全開狂歡",
          vocalStyle: "流行真假音流暢切換（Falsetto Flip）＋俐落切分咬字",
          vocalRange: "G3 - F5",
          chestRatio: 60, reverbLevel: 58,
          vocalTechniques: "真假音瞬間翻轉（Falsetto Flip）＋80年代復古磁帶延遲（Tape Delay）",
          vocalDiction: "美式英語俐落子音切分、母音明亮開放",
          backingVocals: "80年代復古聲碼器（Vocoder）和聲 ＋ 副歌寬廣八度疊錄",
          leadInstrument: "Juno-106 復古類比合成器 ＆ 閃亮合成器銅管",
          playingArticulation: "十六分音符持續琶音（Arpeggiator）＋放克切分電吉他掃弦",
          counterMelody: "閃亮合成器銅管 Riff 在副歌句尾進行標誌性應答",
          instruments: ["Juno-106 復古合成器", "放克電貝斯（Slap/Finger）", "門控殘響軍鼓（Gated Reverb Snare）", "切分節奏電吉他", "閃亮合成器銅管"],
          bassAndPercussion: "八度跳躍類比合成器貝斯 ＋ 80年代門控殘響軍鼓（Gated Reverb）",
          arrangementDensity: "前奏琶音（3軌）→ 主歌律動（5軌）→ 副歌滿編舞曲（9軌）",
          mixingStyle: "現代超清低頻＋80年代門控殘響（Gated Reverb）空間感",
          stereoImaging: "主唱與底鼓居中紮實，合成器琶音與切分吉他左右鏡像對稱",
          dynamicContrast: "高能量舞曲推進（mf 主歌至 ff 副歌爆發，約 11 dB 落差）",
          formStructure: ["前奏 Intro（合成器琶音）", "主歌 Verse 1", "導歌 Pre-Chorus（鼓點漸強）", "副歌 Chorus（全開復古舞曲）", "主歌 Verse 2", "副歌 Chorus", "橋段 Bridge（合成器 Solo）", "終極副歌 Outro"],
          sectionTimeline: "0:00 Intro 8小節 → 0:16 Verse 16小節 → 0:48 Pre-Chorus 8小節 → 1:05 Chorus 16小節 → 2:10 Synth Solo",
          hookAndMotif: "貫穿全曲的 Juno-106 十六分音符類比合成器琶音動機",
          climaxDesign: "Bridge 復古類比合成器獨奏 Solo 攀升至最高音，直接銜接最後兩遍滿編副歌",
          lyricPattern: "美式直白敘事意象 ＋ 朗朗上口副歌押韻（ABAB / AABB 韻式）",
          rhymeAndProsody: "長母音（night / lights / time / fade）配合副歌長音高音延展",
          sampleSeedLyrics: "Headlights cutting through the midnight rain\nRadio playing that familiar strain\nWe got nowhere left to hide tonight\n\n[Chorus]\nWe're chasing California lights\nBurning fast on the edge of time\nHold me close till the morning fades\nDancing out of the midnight shade"
        },
        {
          id: "uspop_rnb",
          label: "當代另類 R&B / 靈魂流行（SZA / Bruno Mars 風）",
          eraAesthetics: "2020年代當代另類 R&B 與 70年代復古靈魂樂融合美學",
          bpm: 78, timeSignature: "4/4 拍（慵懶 Swing 搖擺感）",
          groovePocket: "極度慵懶延遲拍點（Heavy Laid-back Pocket / Dilla Feel）",
          keyHarmony: "Eb 大調（Maj7 / Min11 豐富延伸和弦）",
          chordProgression: "IVmaj9 - iii7 - ii11 - Imaj9 - VI7alt",
          harmonyTags: ["九和弦與十一和弦色彩", "爵士藍調經過音", "延遲拍點（Laid-back Groove）", "福音式多層和聲疊錄"],
          melodyContour: "自由即興的爵士藍調音階游走 ＋ 副歌真摯情感爬升",
          moods: ["慵懶性感", "深夜告白", "真摯靈魂", "微醺放鬆"],
          emotionalArc: "深夜電鋼琴私語 → 主歌親密獨白 → 副歌靈魂共鳴 → 即興轉音尾奏",
          vocalStyle: "絲滑轉音（Vocal Runs）＋耳語氣聲＋濃厚靈魂共鳴",
          vocalRange: "F3 - G5",
          chestRatio: 72, reverbLevel: 48,
          vocalTechniques: "福音式複雜轉音（Gospel Melisma）＋耳語氣聲與胸聲無縫切換",
          vocalDiction: "美式口語連讀、隨性微拖拍的深夜對話感",
          backingVocals: "福音式六聲部濃郁和聲墊底 ＋ 尾奏雙軌即興 Ad-lib 交織",
          leadInstrument: "Fender Rhodes 電鋼琴 ＆ 指彈爵士電吉他",
          playingArticulation: "電鋼琴溫暖顫音（Tremolo）＋吉他滑音與泛音點綴",
          counterMelody: "室內弦樂四重奏與溫暖貝斯在人聲空隙進行低迴應答",
          instruments: ["Fender Rhodes 電鋼琴", "Warm Analog Bass", "指彈爵士電吉他", "黑膠底噪與脆響軍鼓", "弦樂四重奏點綴"],
          bassAndPercussion: "圓潤類比指彈貝斯 ＋ 帶黑膠底噪的脆響 Lo-Fi 軍鼓",
          arrangementDensity: "全程保持親密溫暖的中度織體（4–6軌），突出人聲細節",
          mixingStyle: "溫暖類比飽和度（Tape Saturation）＋貼耳親密人聲",
          stereoImaging: "人聲極致貼耳居中，Rhodes 電鋼琴立體聲顫音左右搖曳",
          dynamicContrast: "細膩柔和的動態起伏（pp 耳語至 mf 靈魂合唱，約 9 dB）",
          formStructure: ["前奏 Intro（電鋼琴和弦）", "主歌 Verse 1", "副歌 Chorus 1", "主歌 Verse 2（節奏加深）", "副歌 Chorus 2", "即興轉音尾奏 Ad-lib Outro"],
          sectionTimeline: "0:00 Intro 4小節 → 0:12 Verse 16小節 → 1:01 Chorus 16小節 → 1:50 Verse 2 → 2:38 Ad-lib Outro",
          hookAndMotif: "Fender Rhodes 十一和弦進行與副歌開頭長音情感呼喚",
          climaxDesign: "尾奏 Ad-lib Outro 多層福音和聲疊加與主唱高音即興轉音交織",
          lyricPattern: "內心獨白式美式英文詩句 ＋ 靈魂樂即興重複句",
          rhymeAndProsody: "口語內韻（Internal Rhyme）與柔和尾韻（chair / everywhere / longer / closer）",
          sampleSeedLyrics: "3AM and your jacket's still on my chair\nCoffee's cold but your scent is everywhere\nWhy do we always talk in circles when it hurts?\n\n[Chorus]\nSay you'll stay just a little while longer\nEvery heartbeat pulling me in closer\nIn the quiet of this Brooklyn room\nI'm still falling right back to you"
        }
      ],
      themeCategories: {
        "公路與城市": ["California", "Brooklyn", "Midnight Highway", "Neon Motel", "Sunset Blvd", "Rooftop", "Rainy Cab"],
        "愛情張力": ["Heartbreak", "Velvet", "Gravity", "Déjà Vu", "Bittersweet", "Afterhours", "Magnetic"],
        "自我與自由": ["Paper Crown", "Wildfire", "Golden Hour", "Unstoppable", "Stardust", "Mirage", "Phoenix"],
        "派對與夜生活": ["Disco Ball", "Champagne", "Stereo", "Electric", "Slow Dance", "Afterparty", "Flashlight"]
      }
    },

    classical: {
      id: "classical",
      icon: "🎻",
      name: "古典交響與室內樂",
      enName: "Classical Music",
      desc: "浪漫派協奏曲、巴洛克對位、印象派鋼琴、美聲詠嘆調",
      defaultTitle: "夜曲 Op.27 No.2：月下海潮",
      titlePool: [
        "夜曲 Op.27 No.2：月下海潮", "d小調悲劇序曲（Tragic Overture）", "秋日薩拉班德舞曲",
        "極光下的大提琴協奏曲", "威尼斯水影印象詩", "星辰與深淵交響詩", "聖母悼歌變奏曲"
      ],
      presets: [
        {
          id: "class_romantic",
          label: "浪漫派交響詩 / 鋼琴協奏曲（拉赫曼尼諾夫／蕭邦風）",
          eraAesthetics: "19世紀晚期浪漫主義交響與鋼琴協奏曲輝煌美學",
          bpm: 66, timeSignature: "3/4 拍 或 4/4 拍（Adagio 慢板彈性速度）",
          groovePocket: "高度自由的浪漫派彈性速度（Tempo Rubato）與呼吸漸慢",
          keyHarmony: "C# 小調轉 Db 大調（半音階轉調與減七和弦）",
          chordProgression: "i - iv6 - N6（拿坡里六和弦）- V7/V - V7 - I（同主音大調輝煌解決）",
          harmonyTags: ["半音階和聲遊走", "減七和弦戲劇張力", "拿坡里六和弦（Neapolitan 6th）", "關係大調輝煌轉折"],
          melodyContour: "綿延不絕的歌唱性寬廣長線條（Cantabile）與深情八度大跳",
          moods: ["史詩悲壯", "深邃詩意", "戲劇衝突", "崇高輝煌"],
          emotionalArc: "低音弦樂陰鬱低語 → 抒情主題展開 → 華彩炫技風暴 → 全樂團輝煌昇華",
          vocalStyle: "戲劇女高音 / 次女高音美聲（Bel Canto Operatic）",
          vocalRange: "A3 - C6（美聲全音域）",
          chestRatio: 70, reverbLevel: 85,
          vocalTechniques: "義大利傳統美聲連音（Legato）＋戲劇性高音共鳴與弱音控制（Messa di Voce）",
          vocalDiction: "義大利文／拉丁文母音純淨共鳴，子音清晰穿透交響樂團",
          backingVocals: "必要時加入交響混聲合唱團（Symphonic Choir）營造神聖史詩感",
          leadInstrument: "史坦威平台鋼琴獨奏 ＆ 全編制交響弦樂團",
          playingArticulation: "鋼琴深沉踏板共鳴與瀑布式琶音 ＋ 弦樂全弓深情揉弦（Espressivo）",
          counterMelody: "法國號與雙簧管在鋼琴與弦樂主旋律之間進行英雄式與哀婉式對位",
          instruments: ["史坦威平台鋼琴獨奏", "全編制交響弦樂團", "法國號（French Horn）", "雙簧管（Oboe 哀婉獨奏）", "定音鼓（Timpani 滾奏）", "豎琴琶音"],
          bassAndPercussion: "低音大提琴深沉撥奏與長音 ＋ 定音鼓（Timpani）戲劇性滾奏與鈸擊",
          arrangementDensity: "從獨奏鋼琴與單簧管（2聲部）層層疊加至完整 60 人交響樂團齊奏",
          mixingStyle: "維也納金色大廳自然堂音（Concert Hall Natural Acoustic）",
          stereoImaging: "標準交響樂團舞台擺位（第一小提琴左、大提琴右、銅管打擊居中後方）",
          dynamicContrast: "極致交響動態跨度（ppp 極弱耳語至 fff 全樂團轟鳴，超過 22 dB）",
          formStructure: ["序奏 Introduzione（低音弦樂陰鬱鋪陳）", "呈示部第一主題（抒情長線條旋律）", "發展部 Development（半音轉調與對位衝突）", "華彩樂段 Cadenza（獨奏炫技爆發）", "再現部 Recapitulation（全樂團輝煌齊奏）", "尾聲 Coda（漸弱歸於寧靜）"],
          sectionTimeline: "0:00 序奏 → 0:35 第一主題呈示 → 1:30 發展部衝突 → 2:20 獨奏華彩 → 2:55 再現部齊奏 → 3:40 尾聲",
          hookAndMotif: "由四個半音下行構成的「命運嘆息動機」貫穿全曲所有轉調變奏",
          climaxDesign: "華彩樂段結束後，轉入 Db 大調，全弦樂八度齊奏與法國號齊鳴推向崇高頂點",
          lyricPattern: "義大利文／拉丁文美聲詠嘆調詩體（附中文意譯對照）",
          rhymeAndProsody: "義大利文開放母音（a / o / e）利於美聲共鳴穿透音樂廳空間",
          sampleSeedLyrics: "[Recitativo - 宣敘調]\nNella notte silenziosa, il vento sussurra il tuo nome,\n(在寂靜的夜裡，微風低語著你的名字，)\n\n[Aria - 詠嘆調]\nO luna d'argento, porta via il mio dolore,\n(啊，銀色的月亮，帶走我的哀傷吧，)\nCome un'onda eterna che torna al mare,\n(如同永恆的波浪終將回歸大海，)\nL'anima mia canta nell'ombra e nella luce.\n(我的靈魂在暗影與光芒中歌唱。)"
        },
        {
          id: "class_baroque",
          label: "巴洛克室內樂與賦格（巴赫／韋瓦第風）",
          eraAesthetics: "18世紀巴洛克時期宮廷室內樂與複音對位建築美學",
          bpm: 108, timeSignature: "4/4 拍（Allegro 活力規律律動）",
          groovePocket: "精準恆定的巴洛克機械律動（Motoric Rhythm）與清晰節拍重音",
          keyHarmony: "D 小調（嚴謹對位法與數字低音 Basso Continuo）",
          chordProgression: "i - V6 - i - iv - VII - III - VI - ii°6 - V - I（皮卡第三度大調終止）",
          harmonyTags: ["卡農與賦格對位（Fugue）", "數字低音持續推進", "模進（Sequence）層層推升", "皮卡第三度終止式"],
          melodyContour: "十六分音符持續流動的裝飾音型（Ornamentation）與嚴謹主題模進",
          moods: ["莊嚴理性", "建築般精密", "莊重輝煌", "靈動跳躍"],
          emotionalArc: "單聲部主題呈示 → 四聲部賦格層層交織 → 密接和應緊湊推升 → 莊嚴終止",
          vocalStyle: "巴洛克清亮花腔美聲（Baroque Coloratura）",
          vocalRange: "C4 - A5",
          chestRatio: 50, reverbLevel: 72,
          vocalTechniques: "純淨直音（Straight Tone）接花腔快速音階跑動（Coloratura Runs）",
          vocalDiction: "拉丁文聖詠清晰顆粒感咬字，與大鍵琴撥弦節奏同步",
          backingVocals: "室內巴洛克四部合唱（SATB）對位應答",
          leadInstrument: "大鍵琴（Harpsichord）＆ 巴洛克小提琴獨奏",
          playingArticulation: "分奏短促顆粒感（Non-legato / Détaché）＋顫音與迴音裝飾奏",
          counterMelody: "大提琴與低音管執行數字低音（Basso Continuo），各弦樂聲部獨立對位",
          instruments: ["大鍵琴（Harpsichord）", "巴洛克小提琴獨奏", "大提琴數字低音", "低音管（Bassoon）", "室內弦樂團"],
          bassAndPercussion: "大提琴與低音管持續推進的數字低音線條（無現代打擊樂器）",
          arrangementDensity: "從單聲部逐漸疊加至四聲部獨立複音對位（4–5個精純聲部）",
          mixingStyle: "歐洲古教堂／巴洛克宮廷室內樂自然殘響",
          stereoImaging: "室內樂半圓形親密擺位，小提琴與大鍵琴左右清晰對話",
          dynamicContrast: "巴洛克特有的階梯式力度對比（Terraced Dynamics，f 與 p 明確切換）",
          formStructure: ["主題呈示 Subject（大鍵琴與小提琴卡農）", "對題展開 Counter-subject", "發展段 Episode（模進轉調）", "密接和應 Stretto（聲部緊密交織）", "終止式 Coda（莊嚴和弦解決）"],
          sectionTimeline: "0:00 主題呈示 → 0:25 對題展開 → 1:05 模進發展段 → 1:50 密接和應高潮 → 2:25 終止式",
          hookAndMotif: "八音符跳躍與十六音符級進組成的巴洛克賦格核心主題（Subject）",
          climaxDesign: "Stretto 密接和應段落四聲部每隔一小節相繼進入主題，最後以皮卡第三度輝煌收束",
          lyricPattern: "拉丁文聖詠／巴洛克詩歌對仗結構",
          rhymeAndProsody: "拉丁文莊重音節重音與對位節奏精準對齊",
          sampleSeedLyrics: "Lux aeterna luceat in tenebris,\n(永恆之光照耀於黑暗之中，)\nPer saecula cantamus gloriam,\n(世世代代我們頌唱榮耀，)\nIn harmonia caeli et terrae.\n(在天地和諧的樂章裡。)"
        }
      ],
      themeCategories: {
        "自然與宇宙": ["月下海潮", "冬日暴風雪", "晨曦微光", "阿爾卑斯山嵐", "星空旋轉", "秋葉飄零"],
        "神話與史詩": ["奧菲斯豎琴", "普羅米修斯", "命運女神", "特洛伊城牆", "聖杯騎士", "鳳凰涅槃"],
        "內心與哲思": ["孤獨沉思", "安魂曲", "永恆之愛", "時間之河", "命運叩門", "狂喜與哀愁"],
        "舞曲與宮廷": ["薩拉班德", "小步舞曲", "威尼斯船歌", "塔朗泰拉", "加沃特舞曲", "夜曲"]
      }
    }
  };


  // =========================================================================
  // 1B. EXPAND EACH OF THE 4 GENRE SYSTEMS TO 20 CURATED SUB-GENRE PRESETS
  // =========================================================================
  (function populate20PresetsPerGenre() {
    const EXTRA_PRESETS = {
      mandopop: [
        { id: "mando_citypop", label: "都會 City Pop（80s 復古放克＋霓虹夜色）", bpm: 108, keyHarmony: "F 大調（Maj7 / 9 都會爵士和弦）", moods: ["都會浪漫", "懷舊電影感", "輕盈通透"], leadInstrument: "Rhodes 電鋼琴 ＆ 放克切分電吉他", instruments: ["Rhodes 電鋼琴", "放克電貝斯", "切分電吉他", "復古合成器銅管", "80s 爵士鼓組"] },
        { id: "mando_campus_folk", label: "校園民歌（木吉他指彈＋清新敘事）", bpm: 96, keyHarmony: "G 大調（溫暖原聲三和弦進行）", moods: ["青春悸動", "清新微甜", "懷舊電影感"], leadInstrument: "原聲木吉他指彈 ＆ 口琴獨奏", instruments: ["原聲木吉他", "口琴", "溫暖電貝斯", "沙鈴與輕打擊", "原聲鋼琴"] },
        { id: "mando_rock_ballad", label: "華語搖滾情歌（電吉他破音＋撕裂高音）", bpm: 78, keyHarmony: "E 小調（搖滾力量和弦與戲劇轉調）", moods: ["史詩悲壯", "克制深情", "高能量爆發"], leadInstrument: "破音電吉他獨奏 ＆ 原聲鋼琴", instruments: ["破音電吉他", "原聲平台鋼琴", "搖滾爵士鼓", "厚實電貝斯", "大型弦樂群"] },
        { id: "mando_indie_band", label: "台灣獨立樂團（草東／告五人式迷幻民謠搖滾）", bpm: 112, keyHarmony: "A 小調（開放和弦＋微失真空間感）", moods: ["深沉哀婉", "戲劇衝突", "都會浪漫"], leadInstrument: "空間系殘響電吉他 ＆ 復古合成器", instruments: ["殘響電吉他", "獨立搖滾鼓組", "溫暖電貝斯", "類比合成器", "原聲木吉他"] },
        { id: "mando_hk_cantopop", label: "港樂黃金年代（90s 粵語電影感抒情）", bpm: 86, keyHarmony: "Bb 大調（經典港式弦樂編制與屬七轉折）", moods: ["懷舊電影感", "深沉哀婉", "宿命感"], leadInstrument: "原聲平台鋼琴 ＆ 薩克斯風獨奏", instruments: ["原聲平台鋼琴", "中音薩克斯風", "大型弦樂群", "溫暖電貝斯", "爵士鼓"] },
        { id: "mando_taiwanese_enka", label: "台語經典演歌抒情（五聲音階＋顫音轉折）", bpm: 74, keyHarmony: "D 小調（日本演歌與台語七字仔轉調）", moods: ["深沉哀婉", "宿命感", "克制深情"], leadInstrument: "中音薩克斯風 ＆ 尼龍弦木吉他", instruments: ["尼龍弦吉他", "中音薩克斯風", "手風琴", "大型弦樂群", "慢板爵士鼓"] },
        { id: "mando_taiwanese_modern", label: "新台語搖滾／民謠（茄子蛋式熱血浪子情）", bpm: 102, keyHarmony: "C 大調（藍調五聲＋搖滾大合唱）", moods: ["真摯靈魂", "懷舊電影感", "高能量爆發"], leadInstrument: "藍調過載電吉他 ＆ 哈蒙德電風琴", instruments: ["過載電吉他", "電風琴 Organ", "搖滾鼓組", "電貝斯", "木吉他"] },
        { id: "mando_urban_rnb", label: "都會療癒 R&B（陶喆／方大同式靈魂律動）", bpm: 88, keyHarmony: "Eb 大調（Maj9 / Min11 爵士靈魂和弦）", moods: ["慵懶性感", "都會浪漫", "真摯靈魂"], leadInstrument: "Fender Rhodes 電鋼琴 ＆ 爵士電吉他", instruments: ["Fender Rhodes 電鋼琴", "爵士電吉他", "現代 R&B 鼓組", "溫暖電貝斯", "弦樂四重奏"] },
        { id: "mando_piano_solo_pop", label: "極簡鋼琴敘事（純鋼琴與貼耳人聲獨白）", bpm: 72, keyHarmony: "F 大調（留白空間與延音踏板共鳴）", moods: ["克制深情", "深夜告白", "細膩含蓄"], leadInstrument: "史坦威平台鋼琴", instruments: ["史坦威平台鋼琴", "獨奏大提琴（尾奏點綴）"] },
        { id: "mando_lofi_chill", label: "華語 Lo-Fi 弛放（黑膠沙沙聲＋深夜電台）", bpm: 78, keyHarmony: "D 大調（爵士七和弦循環）", moods: ["微醺放鬆", "深夜告白", "懷舊電影感"], leadInstrument: "Lo-Fi 電鋼琴 ＆ 悶音電吉他", instruments: ["Lo-Fi 電鋼琴", "卡帶沙沙聲鼓組", "溫暖次低音", "悶音電吉他"] },
        { id: "mando_bossa", label: "華語輕爵士 Bossa Nova（午後咖啡館慵懶風）", bpm: 104, keyHarmony: "C 大調（Maj7 / Dim7 巴西爵士和聲）", moods: ["清新微甜", "微醺放鬆", "輕盈通透"], leadInstrument: "尼龍弦古典吉他 ＆ 長笛", instruments: ["尼龍弦木吉他", "長笛", "爵士刷鼓", "低音大提琴", "電鋼琴"] },
        { id: "mando_drama_ost", label: "戲劇主題曲大歌（弦樂鋪陳＋副歌催淚爆發）", bpm: 80, keyHarmony: "Ab 大調（副歌升半音轉調催淚設計）", moods: ["史詩悲壯", "克制深情", "戲劇衝突"], leadInstrument: "史坦威平台鋼琴 ＆ 獨奏大提琴", instruments: ["原聲平台鋼琴", "獨奏大提琴", "大型弦樂群", "定音鼓與吊鈸", "原聲木吉他"] },
        { id: "mando_pop_dance", label: "華語動感舞曲（蔡依林式時尚電音節拍）", bpm: 124, keyHarmony: "G 小調（舞曲四四拍＋合成器重擊）", moods: ["霸氣自信", "高能量爆發", "微醺狂歡"], leadInstrument: "現代電子合成器 ＆ 放克貝斯", instruments: ["合成器主奏", "現代 EDM 鼓組", "重低音合成貝斯", "人聲切片 Vocal Chops"] },
        { id: "mando_hiphop_melodic", label: "華語旋律饒舌（Melodic Rap＋Trap 808）", bpm: 94, keyHarmony: "C# 小調（Trap 808 滑音與鋼琴循環）", moods: ["午夜馳騁", "霸氣自信", "都會浪漫"], leadInstrument: "暗色鋼琴循環 ＆ 808 重低音", instruments: ["808 次低音", "Trap 碎拍鼓組", "氛圍合成器", "原聲鋼琴"] },
        { id: "mando_opera_fusion", label: "戲曲跨界流行（京劇／歌仔戲唱腔＋現代搖滾）", bpm: 98, keyHarmony: "D 徵調式（五聲音階＋電吉他強力和弦）", moods: ["古今交錯", "戲劇衝突", "史詩悲壯"], leadInstrument: "二胡／嗩吶 ＆ 破音電吉他", instruments: ["二胡", "嗩吶點綴", "京劇鑼鼓", "破音電吉他", "現代搖滾鼓組"] },
        { id: "mando_acoustic_healing", label: "療癒系木吉他民謠（溫暖指彈＋和聲陪伴）", bpm: 86, keyHarmony: "E 大調（開放弦共鳴進行）", moods: ["清新微甜", "微醺放鬆", "真摯靈魂"], leadInstrument: "指彈木吉他 ＆ 烏克麗麗", instruments: ["原聲木吉他", "烏克麗麗", "手鼓 Cajon", "溫暖大提琴"] },
        { id: "mando_synth_retro", label: "千禧年復古電子（2000s 夢幻合成器流行）", bpm: 116, keyHarmony: "A 大調（閃亮合成器琶音進行）", moods: ["Y2K 復古夢幻", "青春悸動", "都會浪漫"], leadInstrument: "千禧年數位合成器 ＆ 電吉他", instruments: ["復古數位合成器", "電子鼓組", "電貝斯", "清亮電吉他"] },
        { id: "mando_youth_rock", label: "熱血青春龐克搖滾（五月天式大合唱能量）", bpm: 136, keyHarmony: "D 大調（明快強力和弦進行）", moods: ["青春悸動", "高能量爆發", "真摯靈魂"], leadInstrument: "雙破音電吉他 ＆ 滿編搖滾鼓", instruments: ["雙破音電吉他", "搖滾爵士鼓", "高能電貝斯", "合成器鋪底"] }
      ],
      kpop: [
        { id: "kpop_synth_retro", label: "復古 Synth-Pop（80s 霓虹合成器＋洗腦副歌）", bpm: 122, keyHarmony: "F# 小調（80s 類比合成器琶音進行）", moods: ["午夜馳騁", "復古摩登", "高能量爆發"], leadInstrument: "Juno 復古合成器 ＆ 放克電貝斯", instruments: ["復古類比合成器", "放克電貝斯", "門控殘響軍鼓", "切分電吉他"] },
        { id: "kpop_teen_fresh", label: "清新元氣女團（青春校園＋明快銅管律動）", bpm: 126, keyHarmony: "C 大調（活力大調進行＋升調終極副歌）", moods: ["青春悸動", "清新微甜", "高能量爆發"], leadInstrument: "明亮合成器銅管 ＆ 清脆電吉他", instruments: ["合成器銅管", "清脆電吉他", "動感流行鼓組", "彈性電貝斯", "拍手音效"] },
        { id: "kpop_boy_performance", label: "男團刀群舞重拍（Noise Music＋工業風 Trap）", bpm: 134, keyHarmony: "E 弗里吉亞調式（重低音半音張力）", moods: ["霸氣自信", "未來賽博感", "高能量爆發"], leadInstrument: "失真合成器主奏 ＆ 工業金屬打擊", instruments: ["失真 808 重低音", "工業風重擊鼓組", "超鋸齒波合成器", "銅管重音"] },
        { id: "kpop_rnb_velvet", label: "絲絨 R&B（Red Velvet 式夢幻和聲＋爵士轉調）", bpm: 92, keyHarmony: "Eb 大調（豐富九和弦與十一和弦進行）", moods: ["慵懶性感", "夢幻暗黑", "細膩含蓄"], leadInstrument: "Fender Rhodes 電鋼琴 ＆ 絲滑貝斯", instruments: ["電鋼琴 Rhodes", "現代 R&B 鼓組", "808 次低音", "多層女聲合音"] },
        { id: "kpop_ost_ballad", label: "韓劇 OST 催淚抒情（鋼琴弦樂＋撕心副歌）", bpm: 74, keyHarmony: "G 大調（經典韓劇催淚下行低音進行）", moods: ["深沉哀婉", "克制深情", "懷舊電影感"], leadInstrument: "史坦威平台鋼琴 ＆ 獨奏大提琴", instruments: ["原聲平台鋼琴", "大型弦樂群", "原聲木吉他", "慢板爵士鼓"] },
        { id: "kpop_hyperpop", label: "未來賽博 Hyperpop（aespa 式金屬質感＋反轉結構）", bpm: 138, keyHarmony: "G# 小調（實驗性電子轉調與變速）", moods: ["未來賽博感", "戲劇反轉", "霸氣自信"], leadInstrument: "金屬質感 FM 合成器 ＆ 失真貝斯", instruments: ["FM 金屬合成器", "重度失真 808", "電子碎拍鼓", "人聲切片"] },
        { id: "kpop_tropical_house", label: "夏日熱帶浩室（Tropical House＋馬林巴琴）", bpm: 108, keyHarmony: "A 小調（陽光海灘和弦循環）", moods: ["輕盈通透", "清新微甜", "微醺狂歡"], leadInstrument: "馬林巴琴合成音色 ＆ 排笛 Pluck", instruments: ["馬林巴合成器", "Tropical 排笛", "浩室四四拍鼓組", "溫暖次低音"] },
        { id: "kpop_disco_funk", label: "復古迪斯可放克（BTS Dynamite 式快樂舞曲）", bpm: 114, keyHarmony: "C# 小調（放克銅管與八度貝斯推進）", moods: ["微醺狂歡", "復古摩登", "高能量爆發"], leadInstrument: "放克切分電吉他 ＆ 真人銅管組", instruments: ["放克電貝斯", "切分電吉他", "真人銅管組", "迪斯可鼓組", "弦樂滑音"] },
        { id: "kpop_afrobeats", label: "K-Pop × Afrobeats（非洲節奏切分＋微醺律動）", bpm: 104, keyHarmony: "D 小調（Afrobeats 切分鼓與溫暖吉他）", moods: ["慵懶性感", "輕盈通透", "都會浪漫"], leadInstrument: "非洲清音電吉他 ＆ Log Drum 低音", instruments: ["Afrobeats 鼓組", "Log Drum 貝斯", "清音電吉他", "氛圍合成墊音"] },
        { id: "kpop_dnb", label: "高速液態鼓打貝斯（Liquid Drum & Bass 清新感）", bpm: 162, keyHarmony: "F# 大調（高速碎拍配夢幻人聲）", moods: ["青春悸動", "輕盈通透", "未來賽博感"], leadInstrument: "液態合成墊音 ＆ 高速 Amen 碎拍", instruments: ["高速 DnB 碎拍鼓", "深沉 Sub Bass", "夢幻合成墊音", "清亮鋼琴"] },
        { id: "kpop_pop_punk", label: "韓系流行龐克（青春搖滾吉他＋雙倍速副歌）", bpm: 148, keyHarmony: "B 大調（熱血龐克強力和弦進行）", moods: ["青春悸動", "高能量爆發", "霸氣自信"], leadInstrument: "破音龐克電吉他 ＆ 疾走爵士鼓", instruments: ["破音電吉他", "龐克鼓組", "電貝斯", "合音吶喊"] },
        { id: "kpop_dark_elegant", label: "暗黑優雅圓舞曲（3/4 拍哥德弦樂＋神祕感）", bpm: 112, timeSignature: "3/4 拍（暗黑圓舞曲律動）", keyHarmony: "C 小調（和聲小調＋管弦撥弦）", moods: ["戲劇衝突", "深沉哀婉", "史詩悲壯"], leadInstrument: "管弦弦樂群 ＆ 大鍵琴點綴", instruments: ["大型弦樂群", "大鍵琴", "現代重拍鼓組", "808 低音"] },
        { id: "kpop_latin_reggaeton", label: "拉丁雷鬼頓舞曲（Reggaeton 節拍＋佛朗明哥吉他）", bpm: 100, keyHarmony: "E 小調（弗里吉亞拉丁和聲）", moods: ["慵懶性感", "霸氣自信", "微醺狂歡"], leadInstrument: "尼龍弦佛朗明哥吉他 ＆ Reggaeton 鼓組", instruments: ["尼龍弦吉他", "Reggaeton 鼓組", "深沉 808", "拉丁打擊樂"] },
        { id: "kpop_city_night", label: "首爾深夜 City Pop（霓虹合成器＋微醺都會感）", bpm: 106, keyHarmony: "G 大調（都會爵士七和弦）", moods: ["都會浪漫", "懷舊電影感", "微醺放鬆"], leadInstrument: "復古電鋼琴 ＆ 放克貝斯", instruments: ["電鋼琴 Rhodes", "放克電貝斯", "80s 合成器", "柔和鼓組"] },
        { id: "kpop_hiphop_boom", label: "90s 復古嘻哈（Old School Boom-Bap＋刷碟）", bpm: 94, keyHarmony: "A 小調（爵士取樣循環＋厚實鼓點）", moods: ["霸氣自信", "復古摩登", "高能量爆發"], leadInstrument: "黑膠刷碟音效 ＆ 銅管取樣", instruments: ["Boom-Bap 鼓組", "黑膠刷碟", "厚實次低音", "爵士銅管取樣"] },
        { id: "kpop_jersey_club", label: "Jersey Club 跳躍舞曲（五連音底鼓＋切分人聲）", bpm: 140, keyHarmony: "D 大調（高能量舞池循環）", moods: ["青春悸動", "高能量爆發", "Y2K 復古夢幻"], leadInstrument: "Jersey Club 跳躍底鼓 ＆ 人聲切片", instruments: ["Jersey Club 鼓組", "人聲切片 Vocal Chops", "明亮合成器", "彈性貝斯"] },
        { id: "kpop_dreamy_synth", label: "夢幻仙氣女團（Oh My Girl 式星光交響電子）", bpm: 120, keyHarmony: "Ab 大調（星光豎琴與弦樂電子融合）", moods: ["詩意唯美", "輕盈通透", "青春悸動"], leadInstrument: "豎琴琶音 ＆ 夢幻弦樂合成器", instruments: ["豎琴琶音", "大型弦樂群", "閃亮合成器", "輕快流行鼓組"] },
        { id: "kpop_acoustic_indie", label: "韓系咖啡館獨立民謠（IU 式溫暖木吉他與口哨）", bpm: 98, keyHarmony: "F 大調（清新原聲和弦進行）", moods: ["清新微甜", "微醺放鬆", "細膩含蓄"], leadInstrument: "原聲木吉他 ＆ 溫暖原聲鋼琴", instruments: ["原聲木吉他", "原聲鋼琴", "輕刷爵士鼓", "低音大提琴"] }
      ],
      uspop: [
        { id: "uspop_billboard_anthem", label: "Billboard 冠軍流行（Taylor Swift 式大氣副歌）", bpm: 118, keyHarmony: "C 大調（I-V-vi-IV 冠軍四和弦進行）", moods: ["高能量爆發", "青春悸動", "都會浪漫"], leadInstrument: "明亮合成器 ＆ 滿編流行鼓組", instruments: ["流行合成器", "原聲木吉他", "現代流行鼓組", "飽滿電貝斯"] },
        { id: "uspop_folk_pop", label: "美式民謠流行（Indie Folk＋溫暖原聲敘事）", bpm: 92, keyHarmony: "G 大調（溫暖原聲分解和弦）", moods: ["懷舊電影感", "真摯靈魂", "細膩含蓄"], leadInstrument: "原聲木吉他 ＆ 柔和原聲鋼琴", instruments: ["原聲木吉他", "原聲鋼琴", "大提琴鋪底", "輕打擊樂"] },
        { id: "uspop_country_pop", label: "現代鄉村流行（Country Pop＋公路自由感）", bpm: 110, keyHarmony: "D 大調（美式鄉村大調進行）", moods: ["午夜馳騁", "真摯靈魂", "清新微甜"], leadInstrument: "斑鳩琴 Banjo ＆ 滑棒電吉他", instruments: ["原聲木吉他", "斑鳩琴", "滑棒電吉他", "鄉村爵士鼓", "電貝斯"] },
        { id: "uspop_trap_pop", label: "美式 Trap-Pop（Ariana Grande 式 808＋高音轉音）", bpm: 106, keyHarmony: "F# 小調（深沉 808＋高速 Hi-Hat 滾奏）", moods: ["霸氣自信", "慵懶性感", "都會浪漫"], leadInstrument: "808 重低音 ＆ 撥弦合成器", instruments: ["808 次低音", "Trap 碎拍鼓組", "氛圍合成墊音", "弦樂撥奏"] },
        { id: "uspop_dark_alt", label: "暗黑另類流行（Billie Eilish 式貼耳耳語＋極簡重低音）", bpm: 84, keyHarmony: "C 小調（極簡暗黑半音張力）", moods: ["深沉哀婉", "深夜告白", "未來賽博感"], leadInstrument: "超深沉 Sub Bass ＆ 極簡指響", instruments: ["超深沉 Sub Bass", "極簡指響與鼓點", "暗黑氛圍合成器", "原聲鋼琴"] },
        { id: "uspop_disco_funk", label: "復古靈魂放克（Bruno Mars 式 70s 真人銅管律動）", bpm: 112, keyHarmony: "D 小調（放克九和弦與切分律動）", moods: ["微醺狂歡", "復古摩登", "高能量爆發"], leadInstrument: "真人銅管組 ＆ Slap 放克貝斯", instruments: ["Slap 放克電貝斯", "真人銅管組", "切分電吉他", "70s 真人鼓組", "電鋼琴"] },
        { id: "uspop_edm_festival", label: "電音音樂節國歌（Progressive House＋大氣 Drop）", bpm: 128, keyHarmony: "A 小調（漸強 Build-up 與滿編 Supersaw Drop）", moods: ["高能量爆發", "微醺狂歡", "史詩悲壯"], leadInstrument: "超鋸齒波合成器 Supersaw ＆ 鋼琴和弦", instruments: ["Supersaw 合成器", "EDM 四四拍鼓組", "重低音貝斯", "明亮鋼琴"] },
        { id: "uspop_neo_soul", label: "新靈魂樂（Neo-Soul＋慵懶爵士搖擺感）", bpm: 82, keyHarmony: "Ab 大調（延伸爵士和弦＋Dilla 延遲拍）", moods: ["慵懶性感", "微醺放鬆", "真摯靈魂"], leadInstrument: "Fender Rhodes 電鋼琴 ＆ 爵士電吉他", instruments: ["電鋼琴 Rhodes", "溫暖電貝斯", "慵懶爵士鼓", "爵士電吉他"] },
        { id: "uspop_pop_rock", label: "美式流行搖滾（Imagine Dragons 式史詩戰鼓）", bpm: 122, keyHarmony: "E 小調（史詩大鼓＋電吉他強力和弦）", moods: ["史詩悲壯", "高能量爆發", "霸氣自信"], leadInstrument: "史詩戰鼓 ＆ 過載電吉他", instruments: ["史詩重擊戰鼓", "過載電吉他", "厚實合成貝斯", "合音吶喊"] },
        { id: "uspop_bedroom_pop", label: "臥室流行（Bedroom Pop＋復古磁帶 Lo-Fi 夢幻感）", bpm: 96, keyHarmony: "E 大調（夢幻合唱效果電吉他）", moods: ["Y2K 復古夢幻", "微醺放鬆", "深夜告白"], leadInstrument: "合唱效果電吉他 ＆ Lo-Fi 合成器", instruments: ["合唱效果電吉他", "Lo-Fi 鼓機", "溫暖電貝斯", "類比墊音"] },
        { id: "uspop_power_ballad", label: "美式鐵肺抒情大歌（Adele 式鋼琴＋福音合唱爆發）", bpm: 72, keyHarmony: "C 小調（深沉鋼琴與副歌福音大合唱）", moods: ["深沉哀婉", "真摯靈魂", "史詩悲壯"], leadInstrument: "史坦威平台鋼琴 ＆ 大型弦樂群", instruments: ["史坦威平台鋼琴", "大型弦樂群", "福音合唱團", "厚重慢板鼓組"] },
        { id: "uspop_westcoast_hiphop", label: "西岸復古嘻哈（G-Funk 合成器＋陽光律動）", bpm: 95, keyHarmony: "G 小調（高音滑音合成器＋彈性貝斯）", moods: ["午夜馳騁", "霸氣自信", "復古摩登"], leadInstrument: "G-Funk 滑音合成器 ＆ 放克貝斯", instruments: ["G-Funk 合成器", "彈性放克貝斯", "經典嘻哈鼓組", "切分電吉他"] },
        { id: "uspop_jazz_pop", label: "美式爵士流行（Norah Jones / Laufey 式微醺復古）", bpm: 88, keyHarmony: "Bb 大調（傳統爵士 II-V-I 和弦進行）", moods: ["微醺放鬆", "都會浪漫", "懷舊電影感"], leadInstrument: "原聲鋼琴 ＆ 低音大提琴", instruments: ["原聲平台鋼琴", "低音大提琴", "爵士刷鼓", "室內弦樂群"] },
        { id: "uspop_latin_pop", label: "美式拉丁流行（熱帶吉他＋動感拉丁節拍）", bpm: 104, keyHarmony: "A 小調（拉丁切分節奏進行）", moods: ["微醺狂歡", "慵懶性感", "輕盈通透"], leadInstrument: "尼龍弦吉他 ＆ 拉丁打擊樂", instruments: ["尼龍弦吉他", "拉丁打擊樂", "現代流行鼓組", "溫暖電貝斯"] },
        { id: "uspop_house_pop", label: "時尚舞池浩室（Deep House / Vogue 伸展台感）", bpm: 124, keyHarmony: "F 小調（經典 House 鋼琴和弦切分）", moods: ["霸氣自信", "微醺狂歡", "復古摩登"], leadInstrument: "90s House 鋼琴 ＆ 深沉浩室貝斯", instruments: ["House 鋼琴", "深沉浩室貝斯", "四四拍舞池鼓組", "開合鈸節奏"] },
        { id: "uspop_emo_punk", label: "美式流行龐克（Olivia Rodrigo 式青春叛逆吉他）", bpm: 152, keyHarmony: "A 大調（高能龐克電吉他與疾走鼓點）", moods: ["青春悸動", "戲劇衝突", "高能量爆發"], leadInstrument: "雙破音電吉他 ＆ 高速龐克鼓", instruments: ["破音電吉他", "龐克爵士鼓", "電貝斯", "原聲木吉他開場"] },
        { id: "uspop_gospel_soul", label: "福音靈魂流行（溫暖管風琴＋滿溢希望大合唱）", bpm: 86, keyHarmony: "Eb 大調（福音四度進行與豐富和聲）", moods: ["真摯靈魂", "崇高輝煌", "高能量爆發"], leadInstrument: "哈蒙德管風琴 ＆ 原聲鋼琴", instruments: ["哈蒙德管風琴", "原聲鋼琴", "福音合唱團", "靈魂樂鼓組"] },
        { id: "uspop_cinematic_pop", label: "電影感夢幻流行（Lana Del Rey 式復古好萊塢）", bpm: 76, keyHarmony: "D 小調（復古弦樂＋黑膠殘響空間）", moods: ["懷舊電影感", "深沉哀婉", "都會浪漫"], leadInstrument: "復古電影弦樂群 ＆ 顫音電吉他", instruments: ["電影弦樂群", "顫音電吉他", "慢板鼓組", "原聲鋼琴"] }
      ],
      classical: [
        { id: "class_impressionist", label: "印象派鋼琴與管弦（德布西／拉威爾式光影水色）", bpm: 68, keyHarmony: "全音音階與九和弦色彩（色彩性和聲）", moods: ["詩意唯美", "輕盈通透", "深邃詩意"], leadInstrument: "史坦威平台鋼琴 ＆ 長笛豎琴", instruments: ["史坦威平台鋼琴", "豎琴琶音", "長笛獨奏", "柔和弦樂群"] },
        { id: "class_classical_symphony", label: "古典樂派交響曲（莫札特／海頓式明朗典雅）", bpm: 116, keyHarmony: "C 大調（嚴謹奏鳴曲式與清晰主屬和聲）", moods: ["莊嚴理性", "靈動跳躍", "清新微甜"], leadInstrument: "古典編制管弦樂團 ＆ 弦樂群", instruments: ["古典弦樂團", "雙簧管", "法國號", "定音鼓", "長笛"] },
        { id: "class_beethoven_heroic", label: "英雄交響與戲劇序曲（貝多芬式命運動機衝突）", bpm: 104, keyHarmony: "C 小調轉 C 大調（命運四音動機與壯闊發展）", moods: ["史詩悲壯", "戲劇衝突", "崇高輝煌"], leadInstrument: "全編制交響樂團 ＆ 銅管齊奏", instruments: ["全編制交響弦樂團", "法國號", "小號與長號", "定音鼓", "木管組"] },
        { id: "class_violin_concerto", label: "浪漫派小提琴協奏曲（炫技華彩＋深情歌唱）", bpm: 78, keyHarmony: "D 大調（獨奏與樂團戲劇對話）", moods: ["深邃詩意", "史詩悲壯", "崇高輝煌"], leadInstrument: "獨奏小提琴 ＆ 全編制交響樂團", instruments: ["獨奏小提琴", "全編制交響弦樂團", "木管組", "法國號", "定音鼓"] },
        { id: "class_cello_solo", label: "大提琴無伴奏與室內樂（巴赫／艾爾加式深沉醇厚）", bpm: 64, keyHarmony: "G 大調（醇厚低音弦樂歌唱線條）", moods: ["深沉哀婉", "深邃詩意", "克制深情"], leadInstrument: "獨奏大提琴", instruments: ["獨奏大提琴", "室內弦樂團（輕柔鋪底）"] },
        { id: "class_string_quartet", label: "弦樂四重奏（四聲部精緻室內樂對話）", bpm: 92, keyHarmony: "F 大調（嚴謹四聲部室內樂對位）", moods: ["莊嚴理性", "細膩含蓄", "詩意唯美"], leadInstrument: "第一小提琴 ＆ 大提琴", instruments: ["第一小提琴", "第二小提琴", "中提琴", "大提琴"] },
        { id: "class_chopin_nocturne", label: "浪漫派鋼琴夜曲（蕭邦式左手琶音＋彈性速度）", bpm: 62, timeSignature: "3/4 拍（浪漫派夜曲彈性律動）", keyHarmony: "Eb 大調（歌唱性裝飾音與細膩半音轉調）", moods: ["深邃詩意", "懷舊電影感", "克制深情"], leadInstrument: "史坦威平台鋼琴獨奏", instruments: ["史坦威平台鋼琴獨奏"] },
        { id: "class_waltz", label: "維也納華麗圓舞曲（小約翰史特勞斯式宮廷舞會）", bpm: 132, timeSignature: "3/4 拍（維也納圓舞曲律動）", keyHarmony: "D 大調（華麗大調旋轉進行）", moods: ["靈動跳躍", "莊重輝煌", "微醺狂歡"], leadInstrument: "交響弦樂群 ＆ 圓舞曲銅管", instruments: ["交響弦樂群", "長笛與單簧管", "法國號", "豎琴", "三角鐵與定音鼓"] },
        { id: "class_belcanto_opera", label: "義大利歌劇美聲詠嘆調（普契尼式極致戲劇張力）", bpm: 66, keyHarmony: "Ab 大調（歌劇管弦烘托與高音華彩）", moods: ["史詩悲壯", "戲劇衝突", "克制深情"], leadInstrument: "歌劇管弦樂團 ＆ 獨奏雙簧管", instruments: ["全編制交響弦樂團", "雙簧管", "豎琴", "法國號", "定音鼓"] },
        { id: "class_requiem_choir", label: "莊嚴安魂曲與交響合唱（神聖史詩混聲合唱）", bpm: 72, keyHarmony: "D 小調（神聖複音合唱與震撼銅管）", moods: ["史詩悲壯", "莊嚴理性", "崇高輝煌"], leadInstrument: "交響混聲合唱團 ＆ 管風琴", instruments: ["交響混聲合唱團", "教堂管風琴", "全編制交響弦樂團", "銅管組", "定音鼓"] },
        { id: "class_minimalism", label: "現代極簡主義室內樂（菲利普格拉斯／久石讓式循環）", bpm: 112, keyHarmony: "A 小調（重複琶音動機層層堆疊）", moods: ["深邃詩意", "建築般精密", "懷舊電影感"], leadInstrument: "原聲鋼琴 ＆ 極簡弦樂群", instruments: ["原聲鋼琴", "室內弦樂團", "馬林巴木琴", "大提琴"] },
        { id: "class_neoclassical_film", label: "新古典電影配樂（Max Richter／坂本龍一式唯美）", bpm: 74, keyHarmony: "F 小調（極簡哀婉和弦＋貼耳毛氈鋼琴）", moods: ["深沉哀婉", "懷舊電影感", "詩意唯美"], leadInstrument: "毛氈柔音鋼琴 ＆ 獨奏大提琴", instruments: ["毛氈鋼琴", "獨奏大提琴", "室內弦樂群", "細微類比合成墊音"] },
        { id: "class_organ_toccata", label: "巴洛克教堂管風琴觸技曲（壯闊哥德式共鳴）", bpm: 100, keyHarmony: "D 小調（管風琴低音踏板與華麗音階跑動）", moods: ["莊重輝煌", "戲劇衝突", "建築般精密"], leadInstrument: "大型教堂管風琴", instruments: ["大型教堂管風琴"] },
        { id: "class_harp_flute", label: "豎琴與長笛田園室內樂（晨曦微光自然氣息）", bpm: 84, keyHarmony: "G 大調（清澈五聲與田園調式）", moods: ["輕盈通透", "詩意唯美", "清新微甜"], leadInstrument: "獨奏長笛 ＆ 音樂會豎琴", instruments: ["獨奏長笛", "音樂會豎琴", "柔和室內弦樂"] },
        { id: "class_spanish_guitar", label: "西班牙古典吉他協奏（阿蘭胡埃斯式熱情哀愁）", bpm: 88, keyHarmony: "D 小調（安達盧西亞弗里吉亞調式）", moods: ["深邃詩意", "戲劇衝突", "克制深情"], leadInstrument: "西班牙古典尼龍弦吉他 ＆ 室內樂團", instruments: ["古典尼龍弦吉他", "室內弦樂團", "英國管", "響板點綴"] },
        { id: "class_ballet_suite", label: "俄國浪漫派芭蕾組曲（柴可夫斯基式夢幻童話）", bpm: 108, keyHarmony: "E 大調（鋼片琴星光＋華麗交響弦樂）", moods: ["靈動跳躍", "詩意唯美", "崇高輝煌"], leadInstrument: "鋼片琴 Celesta ＆ 交響弦樂群", instruments: ["鋼片琴 Celesta", "全編制交響弦樂團", "豎琴", "長笛與單簧管"] },
        { id: "class_brass_fanfare", label: "交響銅管號角與進行曲（凱旋慶典史詩氣勢）", bpm: 118, keyHarmony: "Bb 大調（宏偉四度五度銅管號角進行）", moods: ["崇高輝煌", "莊重輝煌", "高能量爆發"], leadInstrument: "小號與法國號齊奏 ＆ 定音鼓", instruments: ["小號組", "法國號組", "長號與低音號", "定音鼓與小鼓"] },
        { id: "class_nordic_ambient", label: "北歐極簡現代交響（極光冰川空靈大氣）", bpm: 60, keyHarmony: "D 多利亞調式（綿長弦樂持續音與空靈泛音）", moods: ["深邃詩意", "輕盈通透", "莊嚴理性"], leadInstrument: "高音泛音弦樂群 ＆ 慢板法國號", instruments: ["高音弦樂群", "低音大提琴持續音", "法國號", "管鐘與豎琴"] }
      ]
    };

    Object.keys(EXTRA_PRESETS).forEach(sysId => {
      const sys = GENRE_SYSTEMS[sysId];
      if (!sys || !sys.presets || !sys.presets.length) return;
      const base = sys.presets[0];
      EXTRA_PRESETS[sysId].forEach(extra => {
        if (!sys.presets.some(p => p.id === extra.id)) {
          sys.presets.push({ ...base, ...extra });
        }
      });
    });
  })();


  // =========================================================================
  // 1C. THEME INSPIRATION LIBRARY: 4 GENRES x 8 TAILORED CATEGORIES
  // =========================================================================
  (function populate8ThemeCategoriesPerGenre() {
    const TAILORED_THEMES = {
  "mandopop": {
    "時代敘事離別": [
      "末班車月台",
      "散場舊戲院",
      "未寄出的信",
      "泛黃老照片",
      "轉身背影",
      "分手雨天",
      "機場離別",
      "最後一次擁抱",
      "空著的副駕",
      "遺留的外套",
      "舊電影票根",
      "時光膠囊",
      "褪色誓言",
      "無聲告別",
      "夏末晚風",
      "塵封的吉他",
      "多年後重逢",
      "錯過的車站",
      "宿命的句點",
      "回不去的從前"
    ],
    "都會夜色": [
      "霓虹燈火",
      "微醺殘杯",
      "雨夜長街",
      "街角咖啡館",
      "孤獨路燈",
      "深夜廣播",
      "午夜便利店",
      "台北天橋",
      "高架橋車流",
      "城市水窪倒影",
      "凌晨三點",
      "空蕩捷運車廂",
      "夜班計程車",
      "屋頂晚風",
      "霓虹櫥窗",
      "微光小巷",
      "都會天際線",
      "酒吧低語",
      "加班後的夜",
      "不眠城市"
    ],
    "R&B 國風詩意": [
      "青石板雨",
      "江南煙雨",
      "竹林聽風",
      "長安明月",
      "折柳送別",
      "油紙傘下",
      "紅塵過客",
      "古琴餘韻",
      "落花流水",
      "青花瓷韻",
      "墨香書卷",
      "霜染楓林",
      "孤舟遠影",
      "閣樓燭影",
      "桃花源境",
      "寒梅傲雪",
      "古鎮石橋",
      "笛聲悠揚",
      "千年約定",
      "水墨雲煙"
    ],
    "都會情歌心動": [
      "初戀悸動",
      "牽手漫步",
      "曖昧試探",
      "微甜告白",
      "煙火大會",
      "星空約定",
      "耳機共享",
      "單車後座",
      "心跳加速",
      "眼神交會",
      "午後斜陽",
      "白色襯衫",
      "偷看側臉",
      "專屬暱稱",
      "雨中共傘",
      "深夜通話",
      "雙向奔赴",
      "溫柔偏愛",
      "浪漫驚喜",
      "餘生相伴"
    ],
    "人生感悟孤勇": [
      "倔強前行",
      "孤勇追夢",
      "歲月沉澱",
      "黑夜微光",
      "跌倒再起",
      "與自己釋懷",
      "全力奔赴",
      "不忘初心",
      "逆風飛翔",
      "破繭重生",
      "平凡英雄",
      "時間的答案",
      "風雨兼程",
      "不負遇見",
      "微笑面對",
      "夢想清單",
      "溫柔而堅定",
      "獨自長大",
      "越過山丘",
      "餘生漫長"
    ],
    "青春校園記憶": [
      "鳳凰花開",
      "教室靠窗位",
      "黑板與粉筆",
      "操場晚風",
      "制服裙擺",
      "課桌塗鴉",
      "放學鐘聲",
      "社團練團室",
      "夏日汽水",
      "考卷摺痕",
      "單車鈴聲",
      "傳遞小紙條",
      "校門銀杏道",
      "暗戀的背影",
      "圖書館午後",
      "畢業同學錄",
      "藍天白雲",
      "青春誓言",
      "年少輕狂",
      "那年盛夏"
    ],
    "鄉愁與故土": [
      "故鄉月光",
      "阿嬤的老宅",
      "金黃稻浪",
      "巷口陽春麵",
      "老式收音機",
      "童年紙飛機",
      "外婆的搖椅",
      "海邊漁火",
      "山城晨霧",
      "火車鳴笛聲",
      "中秋團圓夜",
      "紅磚古厝",
      "夏日蟬鳴",
      "泛黃家書",
      "微風過田野",
      "廟口紅燈籠",
      "歲月斑駁牆",
      "歸途燈火",
      "傍晚炊煙",
      "異鄉遊子"
    ],
    "深夜治癒獨白": [
      "擁抱自己",
      "慢步調日常",
      "獨處的美學",
      "深呼吸放空",
      "學會放過自己",
      "海邊散心",
      "晨曦微光",
      "雨過天晴",
      "溫熱茶香",
      "找回平靜",
      "內心小花園",
      "星辰作伴",
      "傾聽心跳聲",
      "重新出發",
      "不慌不忙",
      "與孤獨和解",
      "點亮心燈",
      "微小確幸",
      "自由的靈魂",
      "給自己的情書"
    ]
  },
  "kpop": {
    "Y2K 青春悸動": [
      "心動訊號",
      "首爾凌晨微風",
      "耳機分你一半",
      "復古拍立得",
      "汽水氣泡聲",
      "夏夜操場",
      "秘密交換日記",
      "千禧年貼紙",
      "卡帶隨身聽",
      "初戀柔焦濾鏡",
      "課後橘色夕陽",
      "水洗藍牛仔",
      "手機串珠吊飾",
      "心跳2-Step節拍",
      "甜美小暗戀",
      "泡泡糖甜味",
      "街頭塗鴉牆",
      "微風單車道",
      "週末漢江野餐",
      "青春無限循環"
    ],
    "Girl Crush 自信女王": [
      "聚光燈焦點",
      "金色皇冠",
      "無所畏懼",
      "打破所有規則",
      "紅毯登場",
      "致命吸引力",
      "全場主場",
      "女王降臨",
      "燃炸舞台",
      "高跟鞋重拍",
      "眼神鎖定",
      "逆風稱王",
      "耀眼氣場",
      "天生主角",
      "不可複製",
      "極致張揚",
      "掌控節拍",
      "絕對領域",
      "自信微笑",
      "定義自我"
    ],
    "高能量舞池派對": [
      "霓虹舞池",
      "重低音炸場",
      "全場沸騰",
      "雙手舉高",
      "電光節奏",
      "派對鏡球",
      "熱帶泳池趴",
      "夏日浪花節拍",
      "午夜狂歡",
      "煙火連發",
      "音浪襲來",
      "刀群舞律動",
      "節拍加速",
      "微醺氣泡",
      "無限能量",
      "星光音樂節",
      "熱血大合唱",
      "直到日出",
      "霓虹激光",
      "釋放引力"
    ],
    "賽博未來反轉": [
      "全息投影",
      "霓虹海市蜃樓",
      "數據風暴",
      "引力失重",
      "午夜超跑",
      "鏡像迷宮",
      "系統覺醒",
      "虛擬時空",
      "數位錯頻",
      "量子跳躍",
      "星際座標",
      "未來電報訊號",
      "賽博蝴蝶",
      "神經元連結",
      "光速穿越",
      "超維空間",
      "電光脈衝",
      "機械心跳",
      "次元裂縫",
      "反轉協定"
    ],
    "夢幻暗黑魅惑": [
      "血色月蝕",
      "黑天鵝之舞",
      "玫瑰荊棘",
      "午夜十二點鐘聲",
      "迷霧森林",
      "神祕水晶球",
      "催眠視線",
      "絲絨毒藥",
      "哥德古堡",
      "暗夜假面",
      "紫羅蘭幻境",
      "命運塔羅牌",
      "鏡中雙生影",
      "墜落天使",
      "緋紅月光",
      "禁忌秘密花園",
      "幽藍夜蝶",
      "暗影圓舞曲",
      "夢境邊緣",
      "魅惑低語"
    ],
    "首爾都會戀愛": [
      "漢江倒影夜景",
      "江南霓虹燈火",
      "弘大街頭公演",
      "深夜轉角咖啡",
      "南山塔愛情鎖",
      "雨中首爾街頭",
      "地鐵擦肩邂逅",
      "凌晨兩點電話",
      "浪漫初雪約定",
      "便利店暖飲",
      "梨泰院夜色",
      "微醺告白夜",
      "櫻花紛飛大道",
      "屋塔房看星星",
      "城市晚風",
      "轉角再次重逢",
      "都會曖昧訊號",
      "首爾戀愛日記",
      "夜景摩天輪",
      "雙人散步路"
    ],
    "追夢舞台蛻變": [
      "練習室汗水",
      "破繭成蝶",
      "逆襲奇蹟",
      "星光大道起點",
      "跌倒後再起",
      "燃燒的初心",
      "飛向宇宙盡頭",
      "突破極限",
      "夢想啟航",
      "閃耀的瞬間",
      "堅持到最後",
      "迎風全力奔跑",
      "青春宣言",
      "照亮黑夜星火",
      "親手改寫命運",
      "萬眾矚目舞台",
      "勇敢做自己",
      "攀登最高巔峰",
      "金色榮耀獎盃",
      "永不熄滅的光"
    ],
    "戲劇錯頻虐戀": [
      "錯頻的心跳",
      "觸不到的幻影",
      "冷掉的香水味",
      "淚光閃爍",
      "背對背走遠",
      "無法挽回的愛",
      "已讀不回對話框",
      "凌晨失眠循環",
      "殘留的體溫",
      "破碎的誓言",
      "愛情迷宮出口",
      "漸行漸遠背影",
      "寂寞的回音",
      "雨夜心碎獨白",
      "勉強偽裝微笑",
      "回憶反噬心房",
      "最後一支舞",
      "心痛紅色警報",
      "時間瞬間凍結",
      "含淚放手成全"
    ]
  },
  "uspop": {
    "Billboard 自信國歌": [
      "Paper Crown",
      "Unstoppable",
      "Own the Night",
      "Born to Shine",
      "Bulletproof",
      "Main Character",
      "No Apologies",
      "Limitless Sky",
      "Fearless Heart",
      "Diamond Mind",
      "Spotlight Glow",
      "Break the Mold",
      "Rise to the Top",
      "Standing Tall",
      "Electric Anthem",
      "Turn It Up",
      "Crown of Gold",
      "Chasing Greatness",
      "Loud & Proud",
      "Champion Spirit"
    ],
    "80s 霓虹公路": [
      "Midnight Highway",
      "California Lights",
      "Sunset Blvd",
      "Neon Motel",
      "Analog Synth",
      "Chrome Dreams",
      "Convertible Wind",
      "Cassette Tape",
      "Arcade Glow",
      "Pacific Coastline",
      "Retro Diner",
      "Vegas Skyline",
      "Headlights in Rain",
      "Midnight FM Radio",
      "Roller Rink",
      "VHS Memories",
      "Classic Mustang",
      "City Outrun",
      "Neon Rearview",
      "Endless Freeway"
    ],
    "當代 R&B 深夜情慾": [
      "3AM Velvet",
      "Afterhours",
      "Slow Burn",
      "Magnetic Pull",
      "Tangled Sheets",
      "Electric Touch",
      "Midnight Call",
      "Silk & Shadows",
      "Whisper in the Dark",
      "Heavy Gravity",
      "Dimmed Lights",
      "Warm Vinyl Glow",
      "Closer Tonight",
      "Sultry Groove",
      "Candlelight Room",
      "Late Night Drive",
      "Secret Desire",
      "Soft Breathing",
      "Velvet Voice",
      "Lost in You"
    ],
    "民謠敘事獨白": [
      "Autumn Porch",
      "Old Acoustic Guitar",
      "Handwritten Letter",
      "Small Town Road",
      "Rain on Window",
      "Faded Photograph",
      "Paper Planes",
      "Quiet Coffee Shop",
      "Winter Sweater",
      "Train Window View",
      "Childhood House",
      "Dusty Bookshelf",
      "Empty Front Seat",
      "Honest Confession",
      "Fading Polaroid",
      "Pine Forest Trail",
      "Sunday Morning",
      "Memories in Boxes",
      "Gentle Goodbye",
      "Storyteller Heart"
    ],
    "心碎與愛情張力": [
      "Bittersweet",
      "Déjà Vu",
      "Mixed Signals",
      "Broken Promises",
      "Fool for You",
      "Dangerous Love",
      "Toxic Sweet",
      "Last Kiss",
      "Ghost in the Stereo",
      "Cold Coffee",
      "Empty Side of Bed",
      "Walking Away",
      "Tears at Midnight",
      "Still Falling",
      "Paper Heart",
      "Unfinished Song",
      "Love on the Edge",
      "Crying in the Cab",
      "Can't Let Go",
      "After the Storm"
    ],
    "舞池派對狂歡": [
      "Disco Ball",
      "Champagne Pop",
      "Dancefloor Fever",
      "Velvet Rope",
      "Neon Pulse",
      "Bass Drop",
      "Glitter Rain",
      "Hands in the Air",
      "DJ Spin Back",
      "Weekend Magic",
      "Afterparty Glow",
      "Stereo Loud",
      "Flashlight Beams",
      "VIP Lounge",
      "Electric Groove",
      "Midnight Club",
      "Cocktail Sparks",
      "Nonstop Rhythm",
      "Starlight Disco",
      "Until Sunrise"
    ],
    "美式夏日青春": [
      "Endless Summer",
      "Beach Bonfire",
      "Golden Hour",
      "Roller Skates",
      "Iced Lemonade",
      "Ferris Wheel",
      "Boardwalk Lights",
      "Sun-Kissed Skin",
      "Poolside Stereo",
      "First Love Spark",
      "Fireflies at Dusk",
      "Ocean Waves",
      "Palm Tree Breeze",
      "Cruising Fast",
      "Sunset Kiss",
      "Starry Roof",
      "Teenage Dream",
      "Retro Polaroid",
      "Warm Sand",
      "Young & Wild"
    ],
    "靈魂希望自由": [
      "Silver Lining",
      "Higher Ground",
      "Gospel Choir",
      "Wildfire Free",
      "Guiding Light",
      "Phoenix Rising",
      "Open Road Ahead",
      "Rising Sun",
      "Healing Rain",
      "True Colors",
      "Unbreakable Soul",
      "Warm Embrace",
      "Inner Fire",
      "Miracle Moment",
      "Promise Land",
      "Deep Breath",
      "Peace of Mind",
      "Bright Tomorrow",
      "Love Wins",
      "New Chapter"
    ]
  },
  "classical": {
    "浪漫派命運史詩": [
      "命運叩門動機",
      "悲劇序曲",
      "暴風雨樂章",
      "英雄凱旋進行",
      "狂喜與哀愁",
      "深淵的凝視",
      "宿命的對決",
      "華彩炫技爆發",
      "全樂團輝煌齊奏",
      "極光下的協奏",
      "燃燒的靈魂",
      "掙扎與崇高昇華",
      "浪潮般的鋼琴琶音",
      "史詩悲壯終章",
      "星辰與深淵",
      "雪原孤獨行旅",
      "自由的號角",
      "激昂的轉調高潮",
      "鳳凰涅槃重生",
      "永恆的讚歌"
    ],
    "巴洛克宮廷賦格": [
      "四聲部賦格主題",
      "密接和應高潮",
      "卡農嚴謹對位",
      "大鍵琴清脆撥弦",
      "數字低音推進",
      "薩拉班德舞曲",
      "宮廷小步舞曲",
      "華麗吉格舞曲",
      "加沃特宮廷舞",
      "帕薩卡利亞變奏",
      "凡爾賽宮廷晚宴",
      "巴洛克雙小提琴",
      "教堂管風琴觸技",
      "階梯式力度對比",
      "皮卡第三度終止",
      "裝飾音顫音迴音",
      "威尼斯宮廷合奏",
      "建築般精密織體",
      "宮廷假面舞會",
      "莊嚴大協奏曲"
    ],
    "印象派光影水色": [
      "威尼斯水影",
      "月光灑落湖面",
      "水妖嬉戲漣漪",
      "雲端漫步遐想",
      "雨中秘密花園",
      "沉沒教堂倒影",
      "印象日出晨霧",
      "金色鯉魚游動",
      "微風輕拂柳枝",
      "薄霧中的帆影",
      "星夜水面折射",
      "睡蓮池畔靜謐",
      "水晶噴泉水花",
      "海市蜃樓幻影",
      "銀色山嵐霧氣",
      "紫羅蘭色黃昏",
      "彩繪玻璃光影",
      "全音階夢幻色彩",
      "水彩詩意筆觸",
      "豎琴與長笛微光"
    ],
    "美聲詠嘆與歌劇": [
      "深情女高音詠嘆",
      "戲劇宣敘調獨白",
      "月夜愛情二重唱",
      "禁斷的宿命之戀",
      "復仇雷電風暴",
      "輝煌加冕大合唱",
      "華麗歌劇幕間曲",
      "面具舞會陰謀",
      "離別前的嘆息",
      "神聖愛情誓言",
      "終幕悲劇謝幕",
      "狂歡祝酒歌",
      "黎明凱旋詠唱",
      "玫瑰騎士柔情",
      "絕望與奇蹟祈禱",
      "劇場帷幕拉起",
      "英雄臨別遺言",
      "義大利美聲花腔",
      "星光下的嘆詠",
      "永恆戲劇高潮"
    ],
    "自然宇宙與四季": [
      "春之圓舞甦醒",
      "夏日雷電驟雨",
      "秋葉飄零豐收",
      "冬日暴風雪原",
      "月下海潮漲落",
      "晨曦微光破曉",
      "阿爾卑斯山嵐",
      "星空銀河旋轉",
      "牧羊人田園長笛",
      "溪水潺潺流淌",
      "百鳥齊鳴林間",
      "麥浪隨風起伏",
      "清晨葉尖露珠",
      "夕陽牧歸鐘聲",
      "初雪寂靜降臨",
      "海浪拍打礁岩",
      "山谷清澈回音",
      "極光劃過夜空",
      "暮色金色霞光",
      "萬物生機交響"
    ],
    "神話傳說與英雄": [
      "奧菲斯的豎琴",
      "普羅米修斯之火",
      "命運三女神紡線",
      "特洛伊城牆戰火",
      "聖杯騎士遠征",
      "女武神疾風騎行",
      "諸神黃昏終局",
      "阿波羅黃金日車",
      "海神波塞頓怒濤",
      "失落亞特蘭提斯",
      "宙斯雷霆降臨",
      "奇幻森林精靈舞",
      "古希臘大理石神殿",
      "神聖火炬傳承",
      "英雄歸鄉史詩",
      "不朽神話傳說",
      "王者加冕典禮",
      "巨龍與騎士決戰",
      "星辰神諭降臨",
      "永恆英雄讚頌"
    ],
    "教堂聖樂與安魂": [
      "神聖聖母頌",
      "永恆之光照耀",
      "大教堂管風琴",
      "天使聖潔合唱",
      "哥德穹頂迴響",
      "莊嚴安魂曲彌撒",
      "慈悲經低吟祈禱",
      "讚美詩篇齊頌",
      "清晨聖詠清歌",
      "祭壇蠟燭微光",
      "神聖靜默時刻",
      "奇異恩典和聲",
      "天堂之門開啟",
      "巴洛克聖詠對位",
      "榮耀頌輝煌齊鳴",
      "黃昏祈福鐘聲",
      "神聖交響合唱",
      "平和安息終章",
      "聖殿彩窗晨光",
      "心靈救贖頌歌"
    ],
    "孤獨哲思與夜曲": [
      "蕭邦式鋼琴夜曲",
      "大提琴深沉獨白",
      "孤獨的深夜沉思",
      "時間之河流動",
      "追憶似水年華",
      "毛氈鋼琴極簡詩",
      "微光中的希望",
      "內在和平靜謐",
      "生死交界的凝視",
      "無聲的遺憾嘆息",
      "悲憫與溫柔慈悲",
      "心靈深處覺醒",
      "威尼斯孤舟船歌",
      "窗外細雨室內樂",
      "弦樂四重奏對話",
      "冬夜爐火冥想",
      "空靈泛音餘韻",
      "靈魂與永恆對話",
      "漸弱歸於寧靜",
      "月光下的獨行"
    ]
  }
};

    const GENRE_TIME_SIGS = {"mandopop": ["4/4 拍（Rubato 彈性律動）", "4/4 拍（抒情敘事穩健拍）", "4/4 拍（都會 R&B 延遲後拍）", "4/4 拍（City Pop 復古放克律動）", "3/4 拍（華爾滋電影感律動）", "6/8 拍（搖籃曲／慢板律動）"], "kpop": ["4/4 拍（UK Garage 2-Step 碎拍）", "4/4 拍（高能量刀群舞重拍）", "4/4 拍（Disco-Pop 復古律動）", "4/4 拍（Jersey Club 跳躍律動）", "4/4 拍（Afrobeats 切分律動）", "3/4 拍（暗黑優雅圓舞曲）"], "uspop": ["4/4 拍（Billboard 流行大氣律動）", "4/4 拍（慵懶 Swing 搖擺感）", "4/4 拍（80s Synth 脈衝節拍）", "4/4 拍（Trap 808 切分律動）", "4/4 拍（民謠原聲溫暖律動）", "6/8 拍（靈魂抒情搖擺律動）"], "classical": ["3/4 拍（浪漫派圓舞曲感）", "4/4 拍（交響莊嚴進行律動）", "6/8 拍（船歌／田園搖曳律動）", "2/2 拍（巴洛克賦格／對位律動）", "4/4 拍（印象派光影流動律動）", "5/4 拍（現代極簡不對稱律動）"]};
    Object.keys(TAILORED_THEMES).forEach(sysId => {
      if (GENRE_SYSTEMS[sysId]) {
        GENRE_SYSTEMS[sysId].themeCategories = TAILORED_THEMES[sysId];
      }
      if (GENRE_SYSTEMS[sysId] && GENRE_TIME_SIGS[sysId]) {
        GENRE_SYSTEMS[sysId].timeSignatureOptions = GENRE_TIME_SIGS[sysId];
      }
    });
    const GENRE_MOODS = {"mandopop": ["深沉哀婉", "懷舊電影感", "克制深情", "都會浪漫", "古今交錯", "戲劇衝突", "青春悸動", "清新微甜", "深夜告白", "微醺放鬆", "真摯靈魂", "史詩悲壯", "輕盈通透", "高能量爆發", "宿命感", "慵懶性感", "細膩含蓄", "霸氣自信", "微醺狂歡", "午夜馳騁", "Y2K 復古夢幻"], "kpop": ["霸氣自信", "未來賽博感", "Y2K 復古夢幻", "午夜馳騁", "青春悸動", "高能量爆發", "復古摩登", "慵懶性感", "夢幻暗黑", "戲劇反轉", "微醺狂歡", "詩意唯美", "清新微甜", "細膩含蓄", "深沉哀婉", "克制深情", "懷舊電影感", "輕盈通透", "都會浪漫", "戲劇衝突", "史詩悲壯", "微醺放鬆"], "uspop": ["午夜馳騁", "復古摩登", "慵懶性感", "深夜告白", "高能量爆發", "懷舊電影感", "真摯靈魂", "微醺狂歡", "都會浪漫", "青春悸動", "史詩悲壯", "微醺放鬆", "細膩含蓄", "清新微甜", "霸氣自信", "深沉哀婉", "未來賽博感", "Y2K 復古夢幻", "輕盈通透", "戲劇衝突", "崇高輝煌"], "classical": ["史詩悲壯", "莊嚴理性", "崇高輝煌", "詩意唯美", "建築般精密", "莊重輝煌", "深邃詩意", "輕盈通透", "靈動跳躍", "深沉哀婉", "戲劇衝突", "克制深情", "清新微甜", "細膩含蓄", "懷舊電影感", "微醺狂歡", "高能量爆發"]};
    Object.keys(GENRE_MOODS).forEach(sysId => {
      if (GENRE_SYSTEMS[sysId]) {
        GENRE_SYSTEMS[sysId].moodOptions = GENRE_MOODS[sysId];
      }
    });
  })();

  // =========================================================================
  // 2. UNIVERSAL PROMPT & GUIDE CONTENT
  // =========================================================================
  const UNIVERSAL_ANALYSIS_PROMPT = `請以專業音樂學家、管弦與現代編曲家、以及混音母帶工程師的最高專業視角，針對我上傳的音檔進行全方位音樂元素解析。請依序輸出以下五個完整模組（使用結構化 Markdown 表格呈現）：

1. 基礎曲目與音樂理論參數（Musicology & Theory）：
   - 判斷曲風體系（華語流行 / 韓國 K-Pop / 美國流行 / 古典交響室內樂等）與時代美學定位。
   - 精準分析調性（Key）、和聲進行邏輯（如大調轉關係小調、弗里吉亞調式、九和弦/十一和弦延伸、半音階轉調或五聲音階色彩）。
   - 標註拍號（Time Signature）、基礎速度（BPM）與律動特徵（如 Rubato 彈性速度、2-Step 碎拍、Swing 搖擺或 Four-on-the-Floor）。
   - 解析主歌與副歌的旋律輪廓、音程跳進設計與音域跨度。

2. 編曲配器與音場織體（Orchestration & Texture）：
   - 依序拆解「弦樂組 / 鍵盤與合成器組 / 木管與銅管組 / 節奏與低音組 / 吉他與特殊音效」的具體樂器型號或音色特徵、演奏技法（如滑音、輪指、Gated Reverb 軍鼓、808 次低音）及其在各段落的編曲功能。

3. 人聲聲學與混音製作工程（Vocal Acoustics & Mixing）：
   - 若為人聲曲目，分析演唱者聲部（女低音、高音 Belting、氣聲 R&B、美聲詠嘆調等）、胸腔與頭腔共鳴比例、咬字與顫音（Vibrato / Melisma）技巧；若為純演奏曲，則分析主奏樂器的觸鍵或運弓表情。
   - 分析混音空間感（聲場寬度、板式殘響或音樂廳堂音深度）與動態範圍特徵（類比盤帶暖聲或現代高響度母帶壓縮）。

4. 全曲結構與動態演進矩陣（Structural & Dynamic Matrix）：
   - 列出精確時間軸（0:00 - X:XX）、曲式段落名稱、動態力度標記（pp → ff）、配器密度星等與情感功能。

5. 標準化 JSON 音樂元素輸出（Schema v3.0）：
   - 最後請將上述所有分析結果，嚴格封裝成一段可直接匯入「AI 跨界音樂元素工作站」的 JSON 程式碼（包含 songTitle、sourceReference、genreSystem、musicTheory、orchestrationAndVocals、structureAndLyrics 欄位），並保留原曲的歌詞格律或段落結構供我進行同風格二創。`;

  const GENRE_FOCUS_ADDONS = {
    mandopop: "【華語流行經典加分聚焦】請特別分析中文四聲語調與旋律音高的貼合度、副歌高音跳進的戲劇張力，以及歌詞的對仗排比格律。",
    kpop: "【韓國 K-Pop 加分聚焦】請特別標註 Pre-Chorus 的情緒懸吊設計、Chorus 的英文 Hook 記憶點、Dance Break 的低頻衝擊，以及多聲部和聲疊錄結構。",
    uspop: "【美國流行音樂加分聚焦】請特別分析 Groove 的切分律動（Pocket）、真假音切換（Falsetto Flip）位置，以及副歌四和弦或延伸和弦的律動推進。",
    classical: "【古典交響 / 室內樂加分聚焦】請特別分析曲式結構（如奏鳴曲式呈示部、發展部、華彩樂段 Cadenza 與再現部）、主題動機（Motif）的變奏發展，以及各聲部的對位織體。"
  };

  // =========================================================================
  // 3. APPLICATION STATE & UPLOADED AUDIO STATE
  // =========================================================================
  let state = {
    mode: "lyric_basic",
    step: 1,
    systemId: "mandopop",
    presetId: "mando_ballad",
    sourceLabel: "時代抒情大歌",
    eraAesthetics: "1980–1990年代黃金時代電影敘事美學",
    songTitle: "霓虹散場後",
    themeCategory: "時代敘事離別",
    selectedKeywords: ["末班車月台", "散場舊戲院", "未寄出的信"],
    themeDropdownWord: "末班車月台",
    // Step 2: Rhythm, Mood, Melody & Harmony (Expanded)
    bpm: 92,
    timeSignature: "4/4 拍（Rubato 彈性律動）",
    groovePocket: "延遲後拍（Laid-back）＋副歌前微漸慢（Ritardando）",
    moods: ["深沉哀婉", "懷舊電影感"],
    moodDropdownVal: "深沉哀婉",
    emotionalArc: "低吟壓抑 → 副歌八度爆發 → 尾奏留白餘韻",
    keyHarmony: "B 大調轉關係小調（Modal Mixture）",
    chordProgression: "I - V/7 - vi - IV - ii7 - V7sus4 - V7",
    harmonyTags: ["大調底色轉關係小調", "屬七和弦懸疑解決"],
    melodyContour: "主歌級進低迴（Stepwise）＋副歌大六度／八度戲劇跳進",
    // Step 3: Vocals / Lead Solo, Orchestration, Texture & Acoustics (Expanded)
    vocalStyle: "女中低音（Contralto）絲絨胸聲＋延遲顫音",
    vocalRange: "F#3 - E5（跨12度）",
    chestRatio: 82,
    vocalTechniques: "句尾延遲顫音（Delayed Vibrato）＋氣聲轉真聲過渡",
    vocalDiction: "字頭圓潤飽滿、母音拉長共鳴、語氣貼近敘事口吻",
    backingVocals: "副歌第二遍加入三度／六度溫暖女聲合音鋪底",
    leadInstrument: "獨奏小提琴（深情揉弦與滑音）＆ 史坦威平台鋼琴",
    playingArticulation: "連奏長線條（Legato）＋句尾漸弱（Morendo）呼吸感",
    counterMelody: "長笛與大提琴在人聲／主旋律句尾進行對位應答",
    instruments: ["原聲平台鋼琴", "獨奏小提琴（滑音）", "大型弦樂群", "長笛（句尾點綴）", "爵士鼓（吊鈸滾奏）"],
    bassAndPercussion: "溫暖電貝斯長音支撐 ＋ 吊鈸滾奏與輕刷軍鼓",
    arrangementDensity: "前奏稀疏（2軌）→ 主歌中度（4軌）→ 副歌滿編（8軌）",
    mixingStyle: "80–90年代類比盤帶暖聲＋板式殘響（Plate Reverb）",
    reverbLevel: 65,
    stereoImaging: "人聲／主奏居中貼耳，弦樂群左右極寬包覆，木管偏右點綴",
    dynamicContrast: "寬動態範圍（pp 細語至 ff 管弦齊奏，約 14 dB 落差）",
    // Step 4: Structure, Motifs & Lyrics (Expanded)
    formStructure: ["前奏 Intro（小提琴悲歌）", "主歌 A1（低音敘事對仗）", "副歌 B1（高音八度跳進）", "間奏 Interlude", "副歌 B2（全弦樂張力）", "尾奏 Outro"],
    sectionTimeline: "0:00 前奏 → 0:24 主歌A → 1:05 副歌B → 1:48 間奏 → 2:10 副歌B2 → 3:05 尾奏",
    hookAndMotif: "前奏小提琴四音下行嘆息動機貫穿全曲過門",
    climaxDesign: "2:35 處升半音轉調＋全弦樂齊奏與定音鼓滾奏推向最高潮",
    lyricPattern: "主歌四字/三字對仗排比 ＋ 副歌長句抒情爆發",
    rhymeAndProsody: "主歌押 ie / ang 韻，副歌開口音（a / an）利於高音共鳴",
    generatedLyrics: GENRE_SYSTEMS.mandopop.presets[0].sampleSeedLyrics,
    disabledFormParts: []
  };

  let uploadedAudio = {
    file: null,
    fileName: "",
    mimeType: "",
    objectUrl: null,
    durationSec: 0,
    peaks: [],
    metrics: null,
    isPlayingFile: false,
    geminiApiKey: localStorage.getItem("gemini_music_dna_key") || "",
    geminiModel: localStorage.getItem("gemini_music_dna_model") || "gemini-3-flash-preview",
    isAnalyzingGemini: false,
    lastAppliedReport: null,
    reportExpanded: true,
    geminiAppliedTitle: null,
    geminiAppliedKeywords: null
  };

  let articleSource = {
    activeTab: "file", // "file" | "paste" | "url"
    sourceName: "",
    rawText: "",
    pdfBase64: null,
    pdfMimeType: "",
    urlInput: "",
    conversionMode: "adapt_article", // "adapt_article" | "rewrite_rhyme"
    isExtracting: false,
    isGenerating: false,
    lastSummary: "",
    lastEngineUsed: ""
  };

  let lyriaStudio = {
    model: localStorage.getItem("gemini_lyria_model") || "lyria-3-clip-preview",
    isGenerating: false,
    statusType: "idle", // "idle" | "loading" | "success" | "error"
    statusMessage: "",
    audioUrl: null,
    audioMimeType: "audio/mpeg",
    audioSizeBytes: 0,
    lastModelUsed: "",
    lastSongTitle: "",
    lastPromptSent: "",
    returnedText: "",
    showPromptPreview: false,
    elapsedSec: 0
  };
  let lyriaElapsedTimer = null;

  let sunoTransfer = {
    styleMaxChars: Number(localStorage.getItem("suno_style_max_chars")) || 1000,
    customTitle: null,
    customStyles: null,
    customExclude: null,
    customLyrics: null,
    copiedFields: {},
    isPolishingStyles: false,
    webhookUrl: localStorage.getItem("suno_webhook_url") || "",
    webhookToken: localStorage.getItem("suno_webhook_token") || "",
    webhookModel: localStorage.getItem("suno_webhook_model") || "v4.5",
    isSendingWebhook: false,
    webhookStatusType: "idle", // "idle" | "ok" | "err"
    webhookStatusMsg: ""
  };

  let fileAudioElement = null;

  const isLyricMode = () => state.mode.startsWith("lyric");
  const isAdvMode = () => state.mode.endsWith("adv");
  const currentSystem = () => GENRE_SYSTEMS[state.systemId];

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2600);
  }

  // =========================================================================
  // 4. GUIDE MODAL RENDERER
  // =========================================================================
  function openGuideModal(tab = "prompt") {
    document.getElementById("guideModal").classList.add("open");
    switchGuideTab(tab);
  }

  function closeGuideModal() {
    document.getElementById("guideModal").classList.remove("open");
  }

  function switchGuideTab(tab) {
    ["prompt", "apikey", "permissions"].forEach(id => {
      const btn = document.getElementById("gtab-" + id);
      if (btn) btn.classList.toggle("active", id === tab);
    });
    const body = document.getElementById("guideBody");

    if (tab === "prompt") {
      body.innerHTML = `
        <p style="font-size:13.5px; color:var(--text-secondary); margin-bottom:12px;">
          若您或訪客<strong>不想申請 API Key 或未綁定帳單</strong>，只要在免費的 Gemini 對話視窗上傳音檔，貼上這組「萬用專家級分析指令」，產出 JSON 後複製貼回本工作站右上角的「🧬 音樂元素庫 / JSON 匯入匯出」即可完成無縫二創！
        </p>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
          <strong style="font-size:14px; color:var(--accent);">📋 步驟 A：複製萬用專家級音樂元素提取指令</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-primary" onclick="copyUniversalPrompt(false)">📋 複製純萬用指令</button>
            <button class="btn-secondary" onclick="copyUniversalPrompt(true)">✨ 複製（含「${currentSystem().name}」加分指令）</button>
          </div>
        </div>
        <div class="code-box" id="universalPromptDisplay" style="max-height:210px; margin-bottom:16px;">${escapeHtml(UNIVERSAL_ANALYSIS_PROMPT)}</div>

        <strong style="font-size:14px; color:var(--accent); display:block; margin-bottom:8px;">🎯 步驟 B：四大曲風專屬加分聚焦詞（可一鍵連同萬用指令複製）</strong>
        <table class="guide-table">
          <thead>
            <tr><th style="width:170px;">上傳曲風類型</th><th>建議追加的聚焦指令</th><th style="width:95px;">操作</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>🇹🇼 華語流行經典</td>
              <td>${escapeHtml(GENRE_FOCUS_ADDONS.mandopop)}</td>
              <td><button class="btn-secondary" onclick="copyAddonPrompt('mandopop')">複製整組</button></td>
            </tr>
            <tr>
              <td>🇰🇷 韓國 K-Pop</td>
              <td>${escapeHtml(GENRE_FOCUS_ADDONS.kpop)}</td>
              <td><button class="btn-secondary" onclick="copyAddonPrompt('kpop')">複製整組</button></td>
            </tr>
            <tr>
              <td>🇺🇸 美國流行音樂</td>
              <td>${escapeHtml(GENRE_FOCUS_ADDONS.uspop)}</td>
              <td><button class="btn-secondary" onclick="copyAddonPrompt('uspop')">複製整組</button></td>
            </tr>
            <tr>
              <td>🎻 古典交響 / 室內樂</td>
              <td>${escapeHtml(GENRE_FOCUS_ADDONS.classical)}</td>
              <td><button class="btn-secondary" onclick="copyAddonPrompt('classical')">複製整組</button></td>
            </tr>
          </tbody>
        </table>
      `;
    } else if (tab === "apikey") {
      body.innerHTML = `
        <div class="info-card" style="margin-bottom:14px;">
          <h4>🔑 什麼是 Gemini API Key？</h4>
          <p style="font-size:13.5px; color:var(--text-secondary);">
            Gemini API Key 是一組由 Google 核發的專屬數位通行證（以 <code>AIza</code> 開頭的 39 位英數字串）。填入本工作站的「軌道 B」後，網頁就能直接將您上傳的音檔送交最新的 <code>gemini-3.1-pro-preview</code>（或 <code>gemini-3-flash-preview</code>）進行專業樂理、配器、混音與同格律新詞解析。
          </p>
        </div>

        <div class="info-card" style="margin-bottom:14px;">
          <h4>🚀 如何獲取 Gemini API Key（四步驟）</h4>
          <ol class="guide-step-list">
            <li>使用您的個人 Google 帳號前往官方開發者平台：<a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="inline-link">https://aistudio.google.com/apikey</a></li>
            <li>進入後若在左側欄，可點擊最左下角的<strong>鑰匙圖示（🔑）</strong>或 <strong>「Dashboard → API keys」</strong>。</li>
            <li>點擊右上角的 <strong>「Create API key」</strong>（或複製系統已為新帳號自動建好的預設金鑰）。</li>
            <li>複製以 <code>AIza...</code> 開頭的字串，貼入本工作站步驟 1 的輸入框即可使用。</li>
          </ol>
        </div>

        <table class="guide-table">
          <thead>
            <tr><th style="width:185px;">模型與額度注意事項</th><th>具體說明與建議</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>gemini-3.1-pro-preview</strong><br><span style="font-size:12px;color:var(--accent);">（可改成最高精度旗艦模型）</span></td>
              <td>具備最強多模態音檔推理與結構化 JSON 輸出能力；若 API 呼叫時遇到免費層級額度限制（Quota），可在下拉選單切換為 <code>gemini-3-flash-preview</code>，或改用「對話框指令法」。</td>
            </tr>
            <tr style="color:var(--accent);">
              <td style="color:var(--accent); font-weight:600;"><strong>金鑰隱私保護</strong></td>
              <td style="color:var(--accent); font-weight:600;">本工作站採用純前端本機儲存（<code style="color:var(--accent);">localStorage</code>），您輸入的金鑰<strong>只存在您自己的瀏覽器中，絕不會寫死在公開的 GitHub HTML 原始碼裡</strong>。</td>
            </tr>
          </tbody>
        </table>
      `;
    } else if (tab === "permissions") {
      body.innerHTML = `
        <p style="font-size:13.5px; color:var(--text-secondary); margin-bottom:12px;">
          本工作站採用 <strong>BYOK（Bring Your Own Key，自帶金鑰）</strong> 安全架構。當您將本專案上傳至 GitHub Pages 公開給其他人使用時，不同功能的權限如下：
        </p>
        <table class="guide-table">
          <thead>
            <tr>
              <th>功能模組</th>
              <th style="width:145px;">是否需 API Key</th>
              <th>其他使用者開啟 GitHub Pages 時的運作方式</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>四大曲風資料庫與創作流</strong><br><span style="font-size:12px;color:#a0a0a0;">步驟 1–5 全部設定、同格律歌詞生成、和聲動機試聽</span></td>
              <td><strong style="color:#4ade80;">❌ 完全不需要</strong></td>
              <td>100% 內建於瀏覽器前端執行，任何人打開網頁就能直接免費使用。</td>
            </tr>
            <tr>
              <td><strong>軌道 A：上傳音檔＋離線聲學提取</strong><br><span style="font-size:12px;color:#a0a0a0;">波形視覺化、自動偵測 BPM、動態範圍、曲風判定</span></td>
              <td><strong style="color:#4ade80;">❌ 完全不需要</strong></td>
              <td>透過瀏覽器原生的 Web Audio API 在使用者本機裝置運算，免連網呼叫外部模型。</td>
            </tr>
            <tr>
              <td><strong>JSON 音樂元素匯入 / 匯出</strong></td>
              <td><strong style="color:#4ade80;">❌ 完全不需要</strong></td>
              <td>直接讀寫本機 <code>.json</code> 檔案，完全離線運作。</td>
            </tr>
            <tr>
              <td><strong>軌道 B：Gemini 3.1 Pro 深度元素解析</strong><br><span style="font-size:12px;color:#a0a0a0;">上傳音檔由 AI 聽寫歌詞、分析細部和聲與配器</span></td>
              <td><strong style="color:var(--accent);">✅ 需自行填入</strong></td>
              <td>為保護您的額度不被公開網頁爬蟲盜用，每位訪客若想直接使用網頁內建的軌道 B，需輸入他們自己的金鑰（僅存於訪客自己的瀏覽器 <code>localStorage</code> 中，彼此完全隔離）；若訪客沒有金鑰，亦可改用頁籤 1 的「對話框指令法」。</td>
            </tr>
          </tbody>
        </table>
      `;
    }
  }

  function copyUniversalPrompt(includeCurrentGenre) {
    let text = UNIVERSAL_ANALYSIS_PROMPT;
    if (includeCurrentGenre && GENRE_FOCUS_ADDONS[state.systemId]) {
      text += "\n\n" + GENRE_FOCUS_ADDONS[state.systemId];
    }
    navigator.clipboard.writeText(text).then(() => {
      showToast(includeCurrentGenre ? `📋 已複製萬用指令＋「${currentSystem().name}」加分指令` : "📋 已複製萬用音樂元素提取指令");
    });
  }

  function copyAddonPrompt(sysId) {
    const text = UNIVERSAL_ANALYSIS_PROMPT + "\n\n" + (GENRE_FOCUS_ADDONS[sysId] || "");
    navigator.clipboard.writeText(text).then(() => {
      showToast(`📋 已複製「${GENRE_SYSTEMS[sysId].name}」專屬提取指令`);
    });
  }

  // =========================================================================
  // 5. MODE & STEP NAVIGATION
  // =========================================================================
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll(".mode-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    const modeNames = {
      lyric_basic: "含歌詞初階",
      inst_basic: "純音樂初階",
      lyric_adv: "含歌詞高階",
      inst_adv: "純音樂高階"
    };
    document.getElementById("modeLabelTag").textContent = modeNames[mode];
    const step1LabelMap = {
      lyric_basic: "1 構想與曲風元素(含歌詞初階)",
      inst_basic: "1 選擇四大曲風資料庫(純音樂初階)",
      lyric_adv: "1 音檔上傳與曲風元素(含歌詞高階)",
      inst_adv: "1 音檔上傳與曲風元素(純音樂高階)"
    };
    const nav1 = document.getElementById("nav-label-1");
    if (nav1) nav1.textContent = step1LabelMap[mode] || "1 音檔上傳與曲風元素";
    document.getElementById("nav-label-3").textContent = isLyricMode() ? "3 人聲樂器與音場" : "3 編曲樂器與音場";
    document.getElementById("nav-label-4").textContent = isLyricMode() ? "4 歌詞結構與格律" : "4 樂曲結構與段落";
    document.getElementById("badge-step4").textContent = isLyricMode() ? "詞曲" : "曲式";
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
  }

  function goStep(stepNum) {
    state.step = Math.max(1, Math.min(5, stepNum));
    document.querySelectorAll(".step-nav-btn").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.step) === state.step);
    });
    document.getElementById("progressFill").style.width = (state.step * 20) + "%";
    renderPanel();
  }

  function updateSummaryBox() {
    const sys = currentSystem();
    document.getElementById("sum-system").textContent = `${sys.icon} ${sys.name}`;
    document.getElementById("sum-source").textContent = state.sourceLabel;
    document.getElementById("sum-title").textContent = state.songTitle || "未命名新作";
    document.getElementById("sum-tempo").textContent = `${state.bpm} BPM · ${state.timeSignature.split("（")[0]}`;
    document.getElementById("sum-key").textContent = state.keyHarmony.split("（")[0];
    document.getElementById("sum-vocal").textContent = isLyricMode()
      ? `${state.vocalStyle.split("（")[0]} / ${state.instruments[0] || ""}`
      : `純演奏：${state.instruments.slice(0, 2).join("＋")}`;
  }

  // =========================================================================
  // 6. AUDIO UPLOAD, WAVEFORM RENDERING & DUAL-TRACK ANALYSIS ENGINE
  // =========================================================================
  async function handleAudioFileUpload(file) {
    if (!file) return;
    if (uploadedAudio.objectUrl) URL.revokeObjectURL(uploadedAudio.objectUrl);

    uploadedAudio.file = file;
    uploadedAudio.fileName = file.name;
    uploadedAudio.mimeType = file.type || inferAudioMimeType(file.name);
    uploadedAudio.objectUrl = URL.createObjectURL(file);
    uploadedAudio.isPlayingFile = false;
    if (fileAudioElement) {
      fileAudioElement.pause();
      fileAudioElement = null;
    }

    showToast(`🎵 正在解碼音檔波形：${file.name}...`);

    try {
      const arrayBuf = await file.arrayBuffer();
      const tempCtx = new (window.AudioContext || window.webkitAudioContext)();
      const audioBuffer = await tempCtx.decodeAudioData(arrayBuf);
      uploadedAudio.durationSec = audioBuffer.duration;

      const channelData = audioBuffer.getChannelData(0);
      const numBars = 140;
      const blockSize = Math.floor(channelData.length / numBars);
      const peaks = [];
      let sumSquares = 0;
      let zeroCrossings = 0;

      for (let i = 0; i < numBars; i++) {
        let maxVal = 0;
        const start = i * blockSize;
        for (let j = 0; j < blockSize; j++) {
          const idx = start + j;
          if (idx >= channelData.length) break;
          const v = Math.abs(channelData[idx]);
          if (v > maxVal) maxVal = v;
          sumSquares += channelData[idx] * channelData[idx];
          if (idx > 0 && ((channelData[idx - 1] >= 0 && channelData[idx] < 0) || (channelData[idx - 1] < 0 && channelData[idx] >= 0))) {
            zeroCrossings++;
          }
        }
        peaks.push(maxVal);
      }

      const rms = Math.sqrt(sumSquares / channelData.length);
      const rmsDb = Math.max(-60, 20 * Math.log10(rms || 1e-6));
      const peakDb = 20 * Math.log10(Math.max(...peaks, 1e-6));
      const crestFactorDb = Math.max(3, Math.min(24, peakDb - rmsDb));
      const zcrRate = zeroCrossings / audioBuffer.duration;

      const detectedBpm = estimateBpmFromBuffer(audioBuffer);
      const suggestedSystem = classifyGenreFromAcoustics(detectedBpm, crestFactorDb, zcrRate, file.name);

      uploadedAudio.peaks = peaks;
      uploadedAudio.metrics = {
        bpm: detectedBpm,
        dynamicRangeDb: crestFactorDb.toFixed(1),
        brightnessHz: Math.round(zcrRate * 0.5),
        suggestedSystemId: suggestedSystem.id,
        suggestedSystemName: suggestedSystem.name
      };

      await tempCtx.close();
      renderPanel();
      drawWaveformCanvas();

      if (isAdvMode() && (uploadedAudio.geminiApiKey || "").trim()) {
        showToast(`✅ 音檔上傳完成，偵測到已輸入 API Key，自動啟動「🧠 軌道 B：Gemini AI 深度解析」...`);
        await runGeminiDeepAnalysis();
      } else {
        showToast(`✅ 波形與基礎聲學提取完成（偵測約 ${detectedBpm} BPM）`);
      }
    } catch (err) {
      showToast(`⚠️ 音檔解碼失敗：${err.message}`);
    }
  }

  function inferAudioMimeType(filename) {
    const ext = filename.split(".").pop().toLowerCase();
    const map = { mp3: "audio/mp3", wav: "audio/wav", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", flac: "audio/flac" };
    return map[ext] || "audio/mp3";
  }

  function estimateBpmFromBuffer(audioBuffer) {
    const sampleRate = audioBuffer.sampleRate;
    const data = audioBuffer.getChannelData(0);
    const maxSamples = Math.min(data.length, sampleRate * 45);
    const hop = Math.floor(sampleRate / 100);
    const env = [];
    for (let i = 0; i < maxSamples; i += hop) {
      let sum = 0;
      for (let j = 0; j < hop && i + j < maxSamples; j++) {
        sum += data[i + j] * data[i + j];
      }
      env.push(Math.sqrt(sum / hop));
    }

    let bestBpm = 96;
    let bestScore = -1;
    for (let bpm = 60; bpm <= 155; bpm++) {
      const lag = Math.round((60 / bpm) * 100);
      let corr = 0;
      for (let i = 0; i < env.length - lag; i++) {
        corr += env[i] * env[i + lag];
      }
      if (corr > bestScore) {
        bestScore = corr;
        bestBpm = bpm;
      }
    }
    return bestBpm;
  }

  function classifyGenreFromAcoustics(bpm, dynamicRangeDb, zcrRate, fileName) {
    const lower = fileName.toLowerCase();
    if (/symphony|concerto|sonata|op\.|chopin|bach|mozart|beethoven|piano|violin|古典|交響|夜曲/.test(lower)) {
      return GENRE_SYSTEMS.classical;
    }
    if (/kpop|k-pop|blackpink|newjeans|bts|aespa|ive|twice|exo|韓|신기루/.test(lower)) {
      return GENRE_SYSTEMS.kpop;
    }
    if (dynamicRangeDb > 13.5 && bpm < 112) {
      return GENRE_SYSTEMS.classical;
    }
    if (bpm >= 118 && dynamicRangeDb < 10.5) {
      return GENRE_SYSTEMS.kpop;
    }
    if (bpm >= 102 && bpm < 126) {
      return GENRE_SYSTEMS.uspop;
    }
    return GENRE_SYSTEMS.mandopop;
  }

  function drawWaveformCanvas() {
    const canvas = document.getElementById("waveformCanvas");
    if (!canvas || !uploadedAudio.peaks.length) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, rect.width * dpr);
    canvas.height = 78 * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const w = rect.width || 600;
    const h = 78;
    ctx.clearRect(0, 0, w, h);

    const peaks = uploadedAudio.peaks;
    const barW = w / peaks.length;
    peaks.forEach((p, idx) => {
      const barH = Math.max(4, p * (h - 10));
      const x = idx * barW;
      const y = (h - barH) / 2;
      ctx.fillStyle = idx % 2 === 0 ? "#ff6d33" : "#ff9466";
      ctx.fillRect(x + 1, y, Math.max(2, barW - 2), barH);
    });
  }

  function toggleUploadedFilePlayback() {
    if (!uploadedAudio.objectUrl) return;
    if (!fileAudioElement) {
      fileAudioElement = new Audio(uploadedAudio.objectUrl);
      fileAudioElement.onended = () => {
        uploadedAudio.isPlayingFile = false;
        renderPanel();
        drawWaveformCanvas();
      };
    }
    if (uploadedAudio.isPlayingFile) {
      fileAudioElement.pause();
      uploadedAudio.isPlayingFile = false;
    } else {
      fileAudioElement.play();
      uploadedAudio.isPlayingFile = true;
    }
    renderPanel();
    drawWaveformCanvas();
  }

  function applyOfflineAcousticExtraction() {
    if (!uploadedAudio.metrics) return;
    const m = uploadedAudio.metrics;
    const sys = GENRE_SYSTEMS[m.suggestedSystemId] || GENRE_SYSTEMS.mandopop;
    state.systemId = sys.id;
    const preset = sys.presets[0];

    loadGenrePreset(sys.id, false, preset.id);
    state.sourceLabel = `音檔聲學提取：${uploadedAudio.fileName.slice(0, 14)}`;
    state.bpm = m.bpm;
    state.reverbLevel = Math.min(92, Math.max(30, Math.round(Number(m.dynamicRangeDb) * 5)));
    uploadedAudio.lastAppliedReport = null;
    uploadedAudio.geminiAppliedTitle = null;
    uploadedAudio.geminiAppliedKeywords = null;

    if (sys.id === "classical" && Number(m.dynamicRangeDb) > 15) {
      setMode("inst_adv");
    } else {
      renderPanel();
      drawWaveformCanvas();
    }
    showToast(`⚡ 已套用離線聲學分析（${sys.name} · ${m.bpm} BPM）！`);
  }

  async function runGeminiDeepAnalysis() {
    if (!uploadedAudio.file) {
      showToast("⚠️ 請先上傳一個音檔！");
      return;
    }
    const apiKey = (uploadedAudio.geminiApiKey || "").trim();
    if (!apiKey) {
      showToast("⚠️ 請先輸入 Gemini API Key，或改用「對話框指令法」");
      openGuideModal("apikey");
      return;
    }
    if (uploadedAudio.file.size > 18 * 1024 * 1024) {
      showToast("⚠️ 瀏覽器直傳建議音檔小於 18MB（可使用裁剪後副歌片段）");
      return;
    }

    uploadedAudio.isAnalyzingGemini = true;
    renderPanel();
    drawWaveformCanvas();

    try {
      const base64Audio = await fileToBase64(uploadedAudio.file);
      const selectedModel = uploadedAudio.geminiModel || "gemini-3-flash-preview";
      const promptText = `你是一位頂級音樂學家、管弦與現代編曲家、聲樂指導及混音母帶工程師。請針對我上傳的音檔進行「最詳盡、極度細膩」的多維度音樂元素拆解，務必完整捕捉原曲所有靈魂特色（包含和聲進行級數、旋律跳進、配器分工、演奏技法、聲場定位、動態演進、動機發展與詞曲格律）。
請判斷它屬於「mandopop（華語流行）」、「kpop（韓國流行）」、「uspop（美國流行）」或「classical（古典樂）」哪一種體系，並嚴格只輸出一段合法的 JSON（不要 markdown 標記或額外解釋），所有欄位皆必須填寫具體專業分析內容：
{
  "schemaVersion": "3.0-FullSpectrum-MusicElements",
  "sourceSongDescription": "原曲風格定位、年代質感與核心魅力精準描述",
  "eraAndAesthetics": "時代美學與製作流派（如 90年代港台電影抒情 / 2024 Y2K UK Garage / 浪漫派晚期交響）",
  "suggestedNewTitle": "為同風格二創建議的新歌名或新曲名稱",
  "genreSystem": { "id": "mandopop 或 kpop 或 uspop 或 classical", "name": "中文體系名稱" },
  "musicTheory": {
    "bpm": 92,
    "timeSignature": "4/4 拍（含具體律動型態）",
    "groovePocket": "節奏律動與微時間感（如延遲後拍 Laid-back、切分重音、Rubato 彈性速度）",
    "keyAndHarmony": "主調性、轉調邏輯與調式色彩（如 B大調轉關係小調、弗里吉亞調式）",
    "chordProgression": "核心和弦進行級數（如 I - V/7 - vi - IV - ii7 - V7）",
    "harmonyFeatures": ["和聲特色1", "和聲特色2", "和聲特色3"],
    "melodyContour": "旋律線條輪廓與音程跳進設計（如主歌級進低迴、副歌八度跳進）",
    "moods": ["核心情緒1", "核心情緒2", "核心情緒3"],
    "emotionalArc": "全曲情緒張力推進曲線（如低吟壓抑 → 導歌懸吊 → 副歌爆發 → 尾奏留白）"
  },
  "orchestrationAndVocals": {
    "isInstrumental": false,
    "vocalStyle": "人聲聲部定位與整體音色（純演奏曲亦請填寫建議改編人聲聲部供參考）",
    "vocalRange": "演唱音域跨度（如 F#3 - E5，跨12度）",
    "chestResonancePercent": 78,
    "vocalTechniques": "細部唱腔技巧（如氣聲起音、句尾延遲顫音、R&B轉音、Belting爆發）",
    "vocalDiction": "咬字發音與語氣表情（如母音拉長共鳴、戲曲韻味、美式連讀切分）",
    "backingVocals": "和聲編排與疊錄層次（如副歌三度/六度合音、八度齊唱、Ad-lib即興）",
    "leadInstrument": "核心主奏樂器與音色型號（如史坦威鋼琴、獨奏小提琴、Juno-106合成器）",
    "playingArticulation": "主奏樂器演奏技法與觸鍵/運弓表情（如滑音、輪指、斷奏、延音踏板）",
    "counterMelody": "副旋律與聲部對位設計（如木管/弦樂在主旋律句尾的對位應答）",
    "instruments": ["樂器1", "樂器2", "樂器3", "樂器4", "樂器5", "樂器6"],
    "bassAndPercussion": "低音線條（Bassline）與打擊節奏組設計（如808次低音、吊鈸滾奏、門控軍鼓）",
    "arrangementDensity": "配器織體密度演變（如前奏極簡2軌 → 主歌4軌 → 副歌滿編8軌）",
    "mixingAcoustics": "混音年代聲學與母帶處理特徵（如類比盤帶暖聲、高響度壓縮、音樂廳堂音）",
    "reverbDepthPercent": 65,
    "stereoImaging": "立體聲場定位與空間擺位（如主奏居中貼耳、弦樂極寬包覆、特效左右乒乓）",
    "dynamicContrast": "全曲動態對比與響度落差（如 pp 細語至 ff 齊奏，動態範圍 14dB）"
  },
  "structureAndLyrics": {
    "themeCategory": "主題意象分類",
    "keywords": ["核心意象詞1", "核心意象詞2", "核心意象詞3", "核心意象詞4"],
    "formStructure": ["前奏 Intro", "主歌 A1", "導歌 Pre-Chorus", "副歌 B1", "間奏 Interlude", "副歌 B2", "橋段 Bridge", "尾奏 Outro"],
    "sectionTimeline": "全曲段落時間軸與小節配置（如 0:00 前奏8小節 → 0:24 主歌16小節 → ...）",
    "hookAndMotif": "全曲最洗腦記憶點（Hook）或主題動機（Motif）發展手法",
    "climaxDesign": "全曲最高潮（Climax）的編曲與和聲引爆設計",
    "lyricPattern": "原曲詞曲句式結構與字數對仗格律",
    "rhymeAndProsody": "押韻韻腳設計與母音共鳴聲韻學特徵",
    "newStyleMatchedLyrics": "依據原曲完整結構、段落標籤、字數格律與押韻規則創作的全新風格歌詞（請寫出完整主歌、導歌、副歌、橋段與尾奏）"
  }
}`;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: promptText },
              { inline_data: { mime_type: uploadedAudio.mimeType, data: base64Audio } }
            ]
          }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json"
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `HTTP ${response.status}`);
      }

      const result = await response.json();
      const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const cleanJsonText = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      const dna = JSON.parse(cleanJsonText);

      if (dna.genreSystem && GENRE_SYSTEMS[dna.genreSystem.id]) {
        state.systemId = dna.genreSystem.id;
      }
      state.sourceLabel = dna.sourceSongDescription || `${selectedModel} 解析：${uploadedAudio.fileName.slice(0, 12)}`;
      if (dna.eraAndAesthetics) state.eraAesthetics = dna.eraAndAesthetics;
      if (dna.suggestedNewTitle) state.songTitle = dna.suggestedNewTitle;
      uploadedAudio.geminiAppliedTitle = state.songTitle;

      if (dna.musicTheory) {
        const mt = dna.musicTheory;
        if (mt.bpm) state.bpm = Number(mt.bpm);
        if (mt.timeSignature) state.timeSignature = mt.timeSignature;
        if (mt.groovePocket) state.groovePocket = mt.groovePocket;
        if (mt.keyAndHarmony) state.keyHarmony = mt.keyAndHarmony;
        if (mt.chordProgression) state.chordProgression = mt.chordProgression;
        if (Array.isArray(mt.harmonyFeatures)) state.harmonyTags = mt.harmonyFeatures;
        if (mt.melodyContour) state.melodyContour = mt.melodyContour;
        if (Array.isArray(mt.moods)) state.moods = mt.moods;
        if (mt.emotionalArc) state.emotionalArc = mt.emotionalArc;
      }

      if (dna.orchestrationAndVocals) {
        const ov = dna.orchestrationAndVocals;
        if (ov.vocalStyle) state.vocalStyle = ov.vocalStyle;
        if (ov.vocalRange) state.vocalRange = ov.vocalRange;
        if (typeof ov.chestResonancePercent === "number") state.chestRatio = ov.chestResonancePercent;
        if (ov.vocalTechniques) state.vocalTechniques = ov.vocalTechniques;
        if (ov.vocalDiction) state.vocalDiction = ov.vocalDiction;
        if (ov.backingVocals) state.backingVocals = ov.backingVocals;
        if (ov.leadInstrument) state.leadInstrument = ov.leadInstrument;
        if (ov.playingArticulation) state.playingArticulation = ov.playingArticulation;
        if (ov.counterMelody) state.counterMelody = ov.counterMelody;
        if (Array.isArray(ov.instruments) && ov.instruments.length) state.instruments = ov.instruments;
        if (ov.bassAndPercussion) state.bassAndPercussion = ov.bassAndPercussion;
        if (ov.arrangementDensity) state.arrangementDensity = ov.arrangementDensity;
        if (ov.mixingAcoustics) state.mixingStyle = ov.mixingAcoustics;
        if (typeof ov.reverbDepthPercent === "number") state.reverbLevel = ov.reverbDepthPercent;
        if (ov.stereoImaging) state.stereoImaging = ov.stereoImaging;
        if (ov.dynamicContrast) state.dynamicContrast = ov.dynamicContrast;

        if (state.mode !== "inst_adv" && state.mode !== "lyric_adv") {
          state.mode = ov.isInstrumental === true ? "inst_adv" : "lyric_adv";
        }
      }

      if (dna.structureAndLyrics) {
        const sl = dna.structureAndLyrics;
        if (sl.themeCategory) state.themeCategory = sl.themeCategory;
        if (Array.isArray(sl.keywords) && sl.keywords.length) state.selectedKeywords = sl.keywords;
        if (Array.isArray(sl.formStructure) && sl.formStructure.length) state.formStructure = sl.formStructure;
        if (sl.sectionTimeline) state.sectionTimeline = sl.sectionTimeline;
        if (sl.hookAndMotif) state.hookAndMotif = sl.hookAndMotif;
        if (sl.climaxDesign) state.climaxDesign = sl.climaxDesign;
        if (sl.lyricPattern) state.lyricPattern = sl.lyricPattern;
        if (sl.rhymeAndProsody) state.rhymeAndProsody = sl.rhymeAndProsody;
        if (sl.newStyleMatchedLyrics) state.generatedLyrics = sl.newStyleMatchedLyrics;
      }

      uploadedAudio.geminiAppliedKeywords = state.selectedKeywords.join("、");
      uploadedAudio.lastAppliedReport = [];
      rebuildAppliedReport();
      uploadedAudio.reportExpanded = true;
      uploadedAudio.isAnalyzingGemini = false;
      setMode(state.mode);
      drawWaveformCanvas();
      showToast(`🧠 ${selectedModel} 深度解析完成！已生成 28 項全方位音樂元素並同步套用至各頁`);
    } catch (err) {
      uploadedAudio.isAnalyzingGemini = false;
      renderPanel();
      drawWaveformCanvas();
      alert("Gemini API 深度解析失敗：" + err.message);
    }
  }

  function rebuildAppliedReport() {
    if (!uploadedAudio.lastAppliedReport) return;
    const modeLabelMap = {
      lyric_basic: "含歌詞初階",
      inst_basic: "純音樂初階",
      lyric_adv: "含歌詞高階",
      inst_adv: "純音樂高階"
    };
    const isInst = !isLyricMode();

    uploadedAudio.lastAppliedReport = [
      // Group 1: Step 1 (Indices 0 - 5)
      { id: 1, item: "01. 運作模式定位", value: modeLabelMap[state.mode] || state.mode, location: "頂部主頁籤 ＆ 左側快照", step: 1 },
      { id: 2, item: "02. 音樂元素體系", value: `${currentSystem().icon} ${currentSystem().name}`, location: "步驟 1「四大曲風資料庫」", step: 1 },
      { id: 3, item: "03. 原曲風格與魅力簡述", value: state.sourceLabel, location: "步驟 1 總覽 ＆ 左側元素快照", step: 1 },
      { id: 4, item: "04. 時代美學與製作流派", value: state.eraAesthetics, location: "步驟 1「時代美學定位」框", step: 1 },
      { id: 5, item: isInst ? "05. 建議新曲名稱" : "05. 建議新歌名", value: `《${state.songTitle}》`, location: "步驟 1「新歌名／新曲名稱」框", step: 1 },
      { id: 6, item: "06. 核心主題關鍵詞", value: state.selectedKeywords.join("、"), location: "步驟 1「主題靈感庫」已選標籤", step: 1 },

      // Group 2: Step 2 (Indices 6 - 13)
      { id: 7, item: "07. 基礎速度（BPM）", value: `${state.bpm} BPM`, location: "步驟 2「速度與節拍律動」滑桿", step: 2 },
      { id: 8, item: "08. 拍號與律動型態", value: state.timeSignature, location: "步驟 2「節拍與律動感」標籤", step: 2 },
      { id: 9, item: "09. 微時間律動（Groove Pocket）", value: state.groovePocket, location: "步驟 2「微時間律動感」輸入框", step: 2 },
      { id: 10, item: "10. 核心情緒氛圍", value: state.moods.join("、"), location: "步驟 2「核心情緒氛圍」複選區", step: 2 },
      { id: 11, item: "11. 全曲情緒張力曲線", value: state.emotionalArc, location: "步驟 2「情緒張力推進曲線」框", step: 2 },
      { id: 12, item: "12. 主調性與調式色彩", value: state.keyHarmony, location: "步驟 2「調性與和聲進行」主框", step: 2 },
      { id: 13, item: "13. 核心和弦進行級數", value: `${state.chordProgression}（${state.harmonyTags.join(" / ")}）`, location: "步驟 2「核心和弦進行級數」框", step: 2 },
      { id: 14, item: "14. 旋律輪廓與音程跳進", value: state.melodyContour, location: "步驟 2「旋律線條與跳進」框", step: 2 },

      // Group 3: Step 3 (Indices 14 - 21) -> Mode-aware between 含歌詞高階 vs 純音樂高階
      isInst
        ? { id: 15, item: "15. 核心主奏樂器與音色", value: state.leadInstrument, location: "步驟 3「核心主奏樂器與音色」框", step: 3 }
        : { id: 15, item: "15. 人聲聲部與音色特質", value: state.vocalStyle, location: "步驟 3「人聲聲線與演唱技巧」框", step: 3 },
      isInst
        ? { id: 16, item: "16. 演奏技法與觸鍵／運弓", value: state.playingArticulation, location: "步驟 3「演奏技法與表情處理」框", step: 3 }
        : { id: 16, item: "16. 胸腔共鳴比例與音域跨度", value: `胸腔共鳴 ${state.chestRatio}% ｜ 音域 ${state.vocalRange}`, location: "步驟 3「共鳴比例滑桿與音域框」", step: 3 },
      isInst
        ? { id: 17, item: "17. 副旋律與聲部對位設計", value: state.counterMelody, location: "步驟 3「副旋律與聲部對位」框", step: 3 }
        : { id: 17, item: "17. 細部唱腔與裝飾音技巧", value: state.vocalTechniques, location: "步驟 3「細部唱腔與裝飾音」框", step: 3 },
      isInst
        ? { id: 18, item: "18. 編曲織體密度演變", value: state.arrangementDensity, location: "步驟 3「編曲織體密度演變」框", step: 3 }
        : { id: 18, item: "18. 咬字發音與和聲疊錄層次", value: `${state.vocalDiction} ｜ ${state.backingVocals}`, location: "步驟 3「咬字發音與合音編排」框", step: 3 },
      { id: 19, item: "19. 核心伴奏樂器編制", value: state.instruments.join("、"), location: "步驟 3「核心伴奏樂器編制」區", step: 3 },
      { id: 20, item: "20. 低音線條與打擊節奏組", value: state.bassAndPercussion, location: "步驟 3「低音線條與打擊組」框", step: 3 },
      { id: 21, item: "21. 混音年代聲學與殘響深度", value: `${state.mixingStyle}（殘響 ${state.reverbLevel}%）`, location: "步驟 3「高階混音年代聲學」框", step: 3 },
      { id: 22, item: "22. 立體聲場定位與動態對比", value: `${state.stereoImaging} ｜ ${state.dynamicContrast}`, location: "步驟 3「立體聲場與動態落差」框", step: 3 },

      // Group 4: Step 4 & Step 5 (Indices 22 - 27)
      { id: 23, item: "23. 曲式結構動態順序", value: state.formStructure.join(" → "), location: "步驟 4「曲式結構動態時間軸」", step: 4 },
      { id: 24, item: "24. 全曲段落時間軸配置", value: state.sectionTimeline, location: "步驟 4「段落時間軸與小節」框", step: 4 },
      { id: 25, item: "25. 核心記憶點（Hook／動機）", value: state.hookAndMotif, location: "步驟 4「核心記憶點與動機」框", step: 4 },
      { id: 26, item: "26. 最高潮（Climax）引爆設計", value: state.climaxDesign, location: "步驟 4「最高潮編曲引爆設計」框", step: 4 },
      isInst
        ? { id: 27, item: "27. 純演奏聲部輪替與力度指引", value: `依據「${state.arrangementDensity}」建立分段演奏指令`, location: "步驟 4「純演奏曲動態張力指引」", step: 4 }
        : { id: 27, item: "27. 詞曲句式格律與押韻聲韻", value: `${state.lyricPattern}（${state.rhymeAndProsody}）`, location: "步驟 4「詞曲格律與押韻聲韻」框", step: 4 },
      isInst
        ? { id: 28, item: "28. AI 純音樂提示詞 ＆ JSON 打包", value: `已整合 28 項元素至英文 Style 提示詞與純演奏藍圖`, location: "步驟 5「輸出與音樂元素 JSON 打包」", step: 5 }
        : { id: 28, item: "28. 同格律全新歌詞 ＆ JSON 打包", value: `已生成 ${state.generatedLyrics.length} 字完整新歌詞並打包 28 項元素`, location: "步驟 4「新詞工作區」＆ 步驟 5「輸出」", step: 5 }
    ];
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result);
        const commaIdx = res.indexOf(",");
        resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function saveApiKey(val) {
    uploadedAudio.geminiApiKey = val;
    localStorage.setItem("gemini_music_dna_key", val);
  }

  function saveGeminiModel(val) {
    uploadedAudio.geminiModel = val;
    localStorage.setItem("gemini_music_dna_model", val);
    showToast(`已切換解析模型為：${val}`);
  }

  // =========================================================================
  // 7. GENRE SYSTEM & PRESET LOADING
  // =========================================================================
  function selectGenreSystem(sysId) {
    state.systemId = sysId;
    const sys = GENRE_SYSTEMS[sysId];
    const firstCategory = Object.keys(sys.themeCategories)[0];
    state.themeCategory = firstCategory;
    state.selectedKeywords = sys.themeCategories[firstCategory].slice(0, 3);
    state.themeDropdownWord = sys.themeCategories[firstCategory][0] || "";
    state.songTitle = sys.defaultTitle;
    loadGenrePreset(sysId, false, sys.presets[0].id);
    showToast(`已切換至「${sys.name}」音樂元素體系`);
  }

  function loadGenrePreset(sysId, fromModal = false, specificPresetId = null) {
    state.systemId = sysId;
    const sys = GENRE_SYSTEMS[sysId];
    const preset = specificPresetId
      ? (sys.presets.find(p => p.id === specificPresetId) || sys.presets[0])
      : sys.presets[0];

    state.presetId = preset.id;
    state.sourceLabel = preset.label.split("（")[0];
    if (preset.eraAesthetics) state.eraAesthetics = preset.eraAesthetics;
    state.bpm = preset.bpm;
    const _tsList = (sys.timeSignatureOptions && sys.timeSignatureOptions.length) ? sys.timeSignatureOptions : null;
    state.timeSignature = (_tsList && _tsList.includes(preset.timeSignature)) ? preset.timeSignature : (_tsList ? _tsList[0] : preset.timeSignature);
    if (preset.groovePocket) state.groovePocket = preset.groovePocket;
    state.keyHarmony = preset.keyHarmony;
    if (preset.chordProgression) state.chordProgression = preset.chordProgression;
    state.harmonyTags = [...preset.harmonyTags];
    if (preset.melodyContour) state.melodyContour = preset.melodyContour;
    state.moods = [...preset.moods];
    if (preset.emotionalArc) state.emotionalArc = preset.emotionalArc;
    state.vocalStyle = preset.vocalStyle;
    state.vocalRange = preset.vocalRange;
    state.chestRatio = preset.chestRatio;
    state.reverbLevel = preset.reverbLevel;
    if (preset.vocalTechniques) state.vocalTechniques = preset.vocalTechniques;
    if (preset.vocalDiction) state.vocalDiction = preset.vocalDiction;
    if (preset.backingVocals) state.backingVocals = preset.backingVocals;
    if (preset.leadInstrument) state.leadInstrument = preset.leadInstrument;
    if (preset.playingArticulation) state.playingArticulation = preset.playingArticulation;
    if (preset.counterMelody) state.counterMelody = preset.counterMelody;
    state.instruments = [...preset.instruments];
    if (preset.bassAndPercussion) state.bassAndPercussion = preset.bassAndPercussion;
    if (preset.arrangementDensity) state.arrangementDensity = preset.arrangementDensity;
    state.mixingStyle = preset.mixingStyle;
    if (preset.stereoImaging) state.stereoImaging = preset.stereoImaging;
    if (preset.dynamicContrast) state.dynamicContrast = preset.dynamicContrast;
    state.formStructure = [...preset.formStructure];
    state.disabledFormParts = [];
    if (preset.sectionTimeline) state.sectionTimeline = preset.sectionTimeline;
    if (preset.hookAndMotif) state.hookAndMotif = preset.hookAndMotif;
    if (preset.climaxDesign) state.climaxDesign = preset.climaxDesign;
    state.lyricPattern = preset.lyricPattern;
    if (preset.rhymeAndProsody) state.rhymeAndProsody = preset.rhymeAndProsody;
    state.generatedLyrics = preset.sampleSeedLyrics;
    state.lyricsManuallyEdited = false;

    if (!sys.themeCategories[state.themeCategory]) {
      const firstCat = Object.keys(sys.themeCategories)[0];
      state.themeCategory = firstCat;
      state.selectedKeywords = sys.themeCategories[firstCat].slice(0, 3);
    }

    if (fromModal) {
      document.getElementById("jsonEditorArea").value = JSON.stringify(buildExportJson(), null, 2);
      showToast(`已載入 ${sys.name} 標準 JSON 範本`);
    }
    renderPanel();
    drawWaveformCanvas();
  }

  function triggerOneClickInspiration() {
    const sys = currentSystem();
    const titles = sys.titlePool;
    state.songTitle = titles[Math.floor(Math.random() * titles.length)];
    const cats = Object.keys(sys.themeCategories);
    const randomCat = cats[Math.floor(Math.random() * cats.length)];
    state.themeCategory = randomCat;
    const pool = [...sys.themeCategories[randomCat]];
    pool.sort(() => Math.random() - 0.5);
    state.selectedKeywords = pool.slice(0, 3);
    state.themeDropdownWord = pool[0] || "";
    generateStyleMatchedLyrics(false);
    renderPanel();
    drawWaveformCanvas();
    showToast(`🎲 已為「${sys.name}」生成靈感與對仗新詞！`);
  }

  // =========================================================================
  // 8. STYLE-MATCHED LYRIC GENERATOR (4 LANGUAGES / STYLES)
  // =========================================================================
  function generateStyleMatchedLyrics(notify = true) {
    const sysId = state.systemId;
    const title = state.songTitle || currentSystem().defaultTitle;
    const kw = state.selectedKeywords.length ? state.selectedKeywords : ["夜色", "微光", "記憶"];
    const k1 = kw[0] || "夜色";
    const k2 = kw[1] || "微光";
    const k3 = kw[2] || "記憶";
    const k4 = kw[3] || k1;
    const parts = (Array.isArray(state.formStructure) && state.formStructure.length)
      ? state.formStructure
      : ["前奏 Intro", "主歌 A1", "副歌 B1", "尾奏 Outro"];

    let verseCount = 0;
    let chorusCount = 0;

    const blocks = parts.map((partLabel, idx) => {
      const lower = partLabel.toLowerCase();
      const tagHeader = `[${idx + 1}. ${partLabel}]`;

      // 1. Intro / 序奏 / 前奏
      if (lower.includes("intro") || partLabel.includes("前奏") || partLabel.includes("序奏")) {
        if (sysId === "mandopop") return `${tagHeader}\n（${state.bpm} BPM｜${state.leadInstrument}緩緩鋪陳，帶出「${k1}」的夜色氛圍）`;
        if (sysId === "kpop") return `${tagHeader}\n(Signature Synth & Vocal Chop · ${state.bpm} BPM)\nYeah, turn the lights up... (${title})`;
        if (sysId === "uspop") return `${tagHeader}\n(Analog Synth Arpeggio & Groove · ${state.bpm} BPM)`;
        return `${tagHeader}\n（交響弦樂與鋼琴呈示部主題動機鋪陳 · ${state.bpm} BPM）`;
      }

      // 2. Outro / 尾奏 / 尾聲 / Coda
      if (lower.includes("outro") || lower.includes("coda") || partLabel.includes("尾奏") || partLabel.includes("尾聲")) {
        if (sysId === "mandopop") return `${tagHeader}\n（音樂漸弱收束，餘韻停留在「${k3}」與「${title}」的回聲中）`;
        if (sysId === "kpop") return `${tagHeader}\n(Fade out with dreamy vocal chops & 808 sub tail — ${title})`;
        if (sysId === "uspop") return `${tagHeader}\n(Falsetto ad-libs fading into midnight static — ${title})`;
        return `${tagHeader}\n（管弦樂輝煌終止式後漸弱歸於寧靜）`;
      }

      // 3. Interlude / 間奏 / Dance Break / 舞蹈 / 華彩 Cadenza
      if (lower.includes("interlude") || lower.includes("dance") || lower.includes("cadenza") || lower.includes("solo") ||
          partLabel.includes("間奏") || partLabel.includes("舞蹈") || partLabel.includes("華彩") || partLabel.includes("獨奏")) {
        if (sysId === "kpop") return `${tagHeader}\n(Half-Time Heavy 808 Drop & Dance Break — 密集鼓點與合成器重擊)`;
        if (sysId === "classical") return `${tagHeader}\n（獨奏樂器華彩炫技樂段 Cadenza，半音階快速跑動推升張力）`;
        return `${tagHeader}\n（器樂對話間奏：${state.leadInstrument}與伴奏聲部交織呼應）`;
      }

      // 4. Pre-Chorus / 導歌
      if (lower.includes("pre-chorus") || lower.includes("prechorus") || partLabel.includes("導歌")) {
        if (sysId === "mandopop") {
          return `${tagHeader}\n當心跳 隨著${k2}慢慢失控\n所有壓抑 在這一秒翻湧\n我們都站在 命運的十字路口`;
        }
        if (sysId === "kpop") {
          return `${tagHeader}\n심장이 뛰는 소리 louder now (${k2})\nNo gravity, we're floating off the ground`;
        }
        if (sysId === "uspop") {
          return `${tagHeader}\nAnd I can feel the rhythm taking over me\nCaught between the ${k2} and the melody`;
        }
        return `${tagHeader}\nCresce la tensione nell'ombra della notte,\n（張力在夜影之中層層攀升，）`;
      }

      // 5. Bridge / 橋段 / 發展部
      if (lower.includes("bridge") || lower.includes("development") || partLabel.includes("橋段") || partLabel.includes("發展")) {
        if (sysId === "mandopop") {
          return `${tagHeader}\n就算世界 突然安靜下來\n穿過${k3}與${k4}的人海\n這一次 我不再選擇離開`;
        }
        if (sysId === "kpop") {
          return `${tagHeader}\n모든 빛이 사라져도 (Even in the dark)\n다시 태어나는 ${title} — high note climax!`;
        }
        if (sysId === "uspop") {
          return `${tagHeader}\nStrip it down to the heartbeat in the dark\nEvery ${k3} igniting a brand new spark`;
        }
        return `${tagHeader}\nNel silenzio eterno, l'anima si risveglia,\n（在永恆的靜默中，靈魂悄然甦醒，）`;
      }

      // 6. Rap Verse / 饒舌
      if (lower.includes("rap") || partLabel.includes("饒舌")) {
        return `${tagHeader}\nYeah, check the tempo, ${k1} flashing in my eyes\n打破所有規則 we never compromise\n${k2} 訊號鎖定全場 spotlight\nStep into the ${title}, own the night`;
      }

      // 7. Chorus / 副歌 / 詠嘆 Aria / 再現部
      if (lower.includes("chorus") || lower.includes("aria") || lower.includes("recapitulation") ||
          partLabel.includes("副歌") || partLabel.includes("詠嘆") || partLabel.includes("再現")) {
        chorusCount++;
        if (sysId === "mandopop") {
          return chorusCount === 1
            ? `${tagHeader}\n我也曾 沉醉 在「${title}」的瞬間\n像飛舞在${k1}裡的蝴蝶\n我也曾 心碎 在轉身的邊緣\n把所有的${k2}都妥協`
            : `${tagHeader}\n燈火將滅 夢也醒（全弦樂張力爆發）\n此刻該向 ${k3}告別\n曲終人散 回頭一瞥\n這就是 我們的「${title}」`;
        }
        if (sysId === "kpop") {
          return chorusCount === 1
            ? `${tagHeader}\nWelcome to my ${title}, feel the rush\n빛나는 ${k3} 속으로 crush\nOh my, oh my, we never slow it down\n이 밤의 주인공은 바로 나 (Right now!)`
            : `${tagHeader}\nBreak the rules, shine into the ${title}\n끝없이 번져가는 ${k4} mirage\nHands up high, we own the spotlight tonight!`;
        }
        if (sysId === "uspop") {
          return chorusCount === 1
            ? `${tagHeader}\nWe're living in the ${title}\nChasing ${k3} till the morning light\nHold me close, don't let the feeling fade\nDancing through the neon masquerade`
            : `${tagHeader}\nTurn it up inside the ${title}\nEvery ${k4} burning twice as bright\nNo looking back, we're wide awake tonight!`;
        }
        return `${tagHeader}\nO luna d'argento, porta via il mio dolore (${title}),\n（啊，銀色的月亮，帶走我的哀傷吧，）\nL'anima mia canta nell'ombra e nella luce.\n（我的靈魂在暗影與光芒中歌唱。）`;
      }

      // 8. Verse / 主歌 / 宣敘 / 主題呈示 OR Custom Segment Name!
      verseCount++;
      const isCustom = !(lower.includes("verse") || lower.includes("recitativo") || lower.includes("subject") ||
                         partLabel.includes("主歌") || partLabel.includes("宣敘") || partLabel.includes("主題"));
      if (sysId === "mandopop") {
        if (isCustom) {
          return `${tagHeader}\n（自訂段落「${partLabel}」專屬詞句）\n在${k1}與${k2}交錯的節拍裡\n把「${title}」寫進每一次呼吸\n留下屬於${k3}的深刻印記`;
        }
        return verseCount === 1
          ? `${tagHeader}\n數不盡 ${k1}明滅\n留不住 ${k2}更迭\n寫不完 關於${k3}的長夜`
          : `${tagHeader}\n風吹過 寂寞的街\n誰還在 ${k4}裡徘徊\n獨自面對 散場後的冷卻`;
      }
      if (sysId === "kpop") {
        if (isCustom) {
          return `${tagHeader}\n(Custom Section: ${partLabel})\n${k1} 위로 번지는 ${title} vibe\n멈출 수 없는 순간 feel alive`;
        }
        return verseCount === 1
          ? `${tagHeader}\n${k1} 속에 번지는 midnight vibe\n숨길 수 없는 ${k2}의 borderline`
          : `${tagHeader}\n멈추지 마 더 깊이 dive in\n우리만의 ${k3}를 깨워봐 tonight`;
      }
      if (sysId === "uspop") {
        if (isCustom) {
          return `${tagHeader}\n(Custom Section: ${partLabel})\nWalking through the ${k1} under ${title}\nEvery beat pulls ${k2} closer in sight`;
        }
        return verseCount === 1
          ? `${tagHeader}\nTracing shadows through the ${k1} glow\nEvery radio playing songs we used to know`
          : `${tagHeader}\nGot ${k2} tangled in my midnight mind\nLeaving all the ${k3} days behind`;
      }
      return `${tagHeader}\nNel silenzio della sera, splende "${title}" (${k1}),\n（在暮色的靜謐之中，「${title}」的光芒悄然綻放，）`;
    });

    state.generatedLyrics = blocks.join("\n\n");
    state.formOrderModified = false;
    if (notify) {
      renderPanel();
      showToast(`✨ 已依照最新 ${parts.length} 個曲式段落順序重新生成對應歌詞！`);
    }
  }

  // =========================================================================
  // 8B. ARTICLE / DOCX / PDF / URL TO LYRICS ENGINE (ONLINE GEMINI + OFFLINE)
  // =========================================================================
  function setArticleTab(tab) {
    articleSource.activeTab = tab;
    renderPanel();
  }

  async function handleArticleFileUpload(file) {
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    articleSource.isExtracting = true;
    articleSource.sourceName = file.name;
    articleSource.pdfBase64 = null;
    articleSource.pdfMimeType = "";
    renderPanel();

    try {
      if (ext === "txt" || ext === "md" || ext === "csv") {
        const text = await file.text();
        articleSource.rawText = text.trim();
        articleSource.isExtracting = false;
        renderPanel();
        showToast(`✅ 已讀取純文字檔「${file.name}」（共 ${articleSource.rawText.length} 字）`);
      } else if (ext === "docx") {
        if (typeof mammoth === "undefined") {
          throw new Error("Word 解析模組尚未載入完成，請確認網路連線後重試，或先將內容複製貼上至「貼上文章／文案」分頁。");
        }
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        articleSource.rawText = (result.value || "").trim();
        articleSource.isExtracting = false;
        renderPanel();
        showToast(`✅ 已萃取 Word 文件「${file.name}」（共 ${articleSource.rawText.length} 字）`);
      } else if (ext === "pdf") {
        // Store base64 for native Gemini multimodal PDF reading when API Key is provided
        if (file.size <= 18 * 1024 * 1024) {
          articleSource.pdfBase64 = await fileToBase64(file);
          articleSource.pdfMimeType = "application/pdf";
        }
        // Also extract plain text via PDF.js so offline mode & preview work seamlessly
        let extractedPages = [];
        if (typeof pdfjsLib !== "undefined") {
          pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          const arrayBuffer = await file.arrayBuffer();
          const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          const maxPages = Math.min(pdfDoc.numPages, 25);
          for (let p = 1; p <= maxPages; p++) {
            const page = await pdfDoc.getPage(p);
            const content = await page.getTextContent();
            const pageText = content.items.map(item => item.str).join(" ");
            extractedPages.push(pageText);
          }
        }
        const combined = extractedPages.join("\n\n").trim();
        articleSource.rawText = combined || (articleSource.pdfBase64
          ? `【已載入 PDF 原始檔案：${file.name}（掃描或特殊排版 PDF，輸入 Gemini API Key 後可直接由 AI 視覺閱讀全文並生成歌詞）】`
          : "");
        articleSource.isExtracting = false;
        renderPanel();
        showToast(`✅ 已載入 PDF「${file.name}」${combined ? `（萃取出 ${combined.length} 字）` : ""}`);
      } else if (ext === "doc") {
        throw new Error("瀏覽器僅支援新版 Word (.docx)，請先用 Word 或 Google 文件另存為 .docx 再上傳。");
      } else {
        throw new Error("不支援的檔案格式，請上傳 .txt、.docx 或 .pdf 檔案。");
      }
    } catch (err) {
      articleSource.isExtracting = false;
      renderPanel();
      alert("文件讀取失敗：" + err.message);
    }
  }

  async function fetchArticleFromUrl() {
    const rawUrl = (articleSource.urlInput || "").trim();
    if (!rawUrl) {
      showToast("⚠️ 請先輸入網址連結（例如 https://...）");
      return;
    }
    const normalizedUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : "https://" + rawUrl;
    articleSource.isExtracting = true;
    articleSource.sourceName = normalizedUrl;
    articleSource.pdfBase64 = null;
    renderPanel();
    showToast("🌐 正在擷取網頁文章內容...");

    try {
      // Primary: Jina Reader markdown extractor (CORS-friendly & strips nav/ads)
      let extractedText = "";
      try {
        const jinaRes = await fetch(`https://r.jina.ai/${normalizedUrl}`);
        if (jinaRes.ok) {
          extractedText = await jinaRes.text();
        }
      } catch (_) {}

      // Fallback: AllOrigins public CORS proxy + DOM text extraction
      if (!extractedText || extractedText.length < 60) {
        const proxyRes = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(normalizedUrl)}`);
        if (proxyRes.ok) {
          const data = await proxyRes.json();
          if (data && data.contents) {
            const doc = new DOMParser().parseFromString(data.contents, "text/html");
            doc.querySelectorAll("script, style, nav, footer, header").forEach(el => el.remove());
            extractedText = (doc.body?.innerText || "").replace(/\n{3,}/g, "\n\n").trim();
          }
        }
      }

      if (!extractedText || extractedText.length < 30) {
        throw new Error("無法自動讀取該網址內容（可能為需登入頁面、YouTube 影音或防爬蟲網站），請直接複製網頁文字貼入「貼上文章／文案」分頁。");
      }

      articleSource.rawText = extractedText.slice(0, 15000);
      articleSource.isExtracting = false;
      renderPanel();
      showToast(`✅ 成功擷取網頁文章（共 ${articleSource.rawText.length} 字）`);
    } catch (err) {
      articleSource.isExtracting = false;
      renderPanel();
      alert("網址擷取失敗：" + err.message);
    }
  }

  function extractKeywordsOfflineFromArticle(text) {
    // Extract meaningful 2-4 char Chinese phrases or English words
    const zhMatches = text.match(/[\u4e00-\u9fa5]{2,4}/g) || [];
    const stopWords = new Set(["我們", "你們", "他們", "這個", "那個", "一個", "可以", "因為", "所以", "如果", "但是", "已經", "沒有", "自己", "什麼", "這樣", "時候", "以及", "透過", "進行", "內容", "文章", "就是", "還是", "如何"]);
    const freq = {};
    zhMatches.forEach(w => {
      if (!stopWords.has(w)) freq[w] = (freq[w] || 0) + 1;
    });
    const sortedZh = Object.entries(freq).sort((a, b) => b[1] - a[1]).map(e => e[0]);
    if (sortedZh.length >= 3) return sortedZh.slice(0, 4);

    const enMatches = (text.toLowerCase().match(/\b[a-z]{4,12}\b/g) || [])
      .filter(w => !["that", "this", "with", "from", "have", "your", "they", "will", "about", "there", "their", "which", "when", "what", "into"].includes(w));
    const enFreq = {};
    enMatches.forEach(w => { enFreq[w] = (enFreq[w] || 0) + 1; });
    const sortedEn = Object.entries(enFreq).sort((a, b) => b[1] - a[1]).map(e => e[0]);
    return [...sortedZh, ...sortedEn].slice(0, 4);
  }

  function generateLyricsFromArticleOffline() {
    const cleanText = (articleSource.rawText || "").replace(/\s+/g, " ").trim();
    if (!cleanText) {
      showToast("⚠️ 請先上傳文件、擷取網址或貼上文章內容！");
      return;
    }

    const sentences = cleanText
      .split(/[。！？!?\n；;]+/)
      .map(s => s.trim())
      .filter(s => s.length >= 4 && s.length <= 42);

    const extractedKw = extractKeywordsOfflineFromArticle(cleanText);
    if (extractedKw.length) {
      state.selectedKeywords = extractedKw;
    }

    // Suggest a concise title from the first meaningful clause if user hasn't customized one
    const firstClause = (sentences[0] || cleanText.slice(0, 12)).replace(/[，,、：:「」『』()（）]/g, "").trim();
    if (firstClause.length >= 2) {
      state.songTitle = firstClause.slice(0, 10);
    }

    const sysId = state.systemId;
    const title = state.songTitle;
    const k1 = state.selectedKeywords[0] || "微光";
    const k2 = state.selectedKeywords[1] || "記憶";
    const k3 = state.selectedKeywords[2] || "遠方";
    const parts = state.formStructure.length ? state.formStructure : ["前奏 Intro", "主歌 A1", "副歌 B1", "尾奏 Outro"];

    let cursor = 0;
    const nextLine = (fallback) => {
      if (!sentences.length) return fallback;
      const raw = sentences[cursor % sentences.length];
      cursor++;
      return raw.length > 22 ? raw.slice(0, 22) : raw;
    };

    const lyricsBlocks = parts.map((partLabel, idx) => {
      const lower = partLabel.toLowerCase();
      const tag = `[${idx + 1}. ${partLabel}]`;

      if (lower.includes("intro") || partLabel.includes("前奏") || partLabel.includes("序奏")) {
        return `${tag}\n（${state.bpm} BPM｜${state.leadInstrument}鋪陳，引出文章主題「${k1}」與「${k2}」）`;
      }
      if (lower.includes("outro") || lower.includes("coda") || partLabel.includes("尾奏") || partLabel.includes("尾聲")) {
        return `${tag}\n（音樂漸弱收束，餘韻停留在「${k3}」與《${title}》的深層迴響）`;
      }
      if (lower.includes("interlude") || lower.includes("dance") || lower.includes("cadenza") ||
          partLabel.includes("間奏") || partLabel.includes("舞蹈") || partLabel.includes("華彩")) {
        return `${tag}\n（器樂變奏間奏：延續「${k1}」的情感張力推向下一段）`;
      }
      if (lower.includes("chorus") || lower.includes("aria") || partLabel.includes("副歌") || partLabel.includes("詠嘆")) {
        const l1 = nextLine(`在${k1}與${k2}之間尋找答案`);
        const l2 = nextLine(`把所有關於${k3}的故事唱完`);
        return `${tag}\n${l1}\n這就是「${title}」最真實的模样\n${l2}\n讓${k1}照亮每一個遠方`;
      }
      if (lower.includes("bridge") || partLabel.includes("橋段")) {
        const b1 = nextLine(`穿過漫長黑夜與沉默`);
        return `${tag}\n${b1}\n當${k2}再次喚醒心中的光\n我們終將在「${title}」重逢`;
      }
      // Verse / Pre-Chorus / Custom
      const v1 = nextLine(`翻開關於${k1}的篇章`);
      const v2 = nextLine(`記錄著${k2}與${k3}的日常`);
      const v3 = nextLine(`每一步都寫滿故事的重量`);
      return `${tag}\n${v1}\n${v2}\n${v3}`;
    });

    state.generatedLyrics = lyricsBlocks.join("\n\n");
    state.lyricsManuallyEdited = true;
    state.formOrderModified = false;
    articleSource.lastSummary = `【離線提煉】已從「${articleSource.sourceName || "貼上文案"}」萃取關鍵詞（${state.selectedKeywords.join("、")}），並依 ${parts.length} 個曲式段落編排為歌詞。`;
    articleSource.lastEngineUsed = "離線智能提煉引擎";

    if (!isLyricMode()) {
      setMode("lyric_adv");
    }
    state.step = 4;
    renderPanel();
    drawWaveformCanvas();
    showToast("⚡ 已透過離線引擎將文章改編為歌詞，並跳轉至步驟 4！");
  }

  async function generateLyricsFromArticle() {
    const hasText = (articleSource.rawText || "").trim().length > 0;
    const hasPdf = Boolean(articleSource.pdfBase64);
    if (!hasText && !hasPdf) {
      showToast("⚠️ 請先上傳 .txt/.docx/.pdf 文件、擷取網址或貼上文章內容！");
      return;
    }

    const apiKey = (uploadedAudio.geminiApiKey || "").trim();
    if (!apiKey) {
      generateLyricsFromArticleOffline();
      return;
    }

    articleSource.isGenerating = true;
    renderPanel();

    try {
      const selectedModel = uploadedAudio.geminiModel || "gemini-3-flash-preview";
      const sys = currentSystem();
      const partsList = state.formStructure.length
        ? state.formStructure.map((p, i) => `${i + 1}. ${p}`).join("\n")
        : "1. 前奏 Intro\n2. 主歌 A1\n3. 副歌 B1\n4. 尾奏 Outro";

      const modeInstruction = articleSource.conversionMode === "rewrite_rhyme"
        ? "請保留參考文本的句式節奏、段落呼吸與修辭張力，進行「同格律二創改寫」，融入新歌名與主題關鍵詞。"
        : "這是一篇尚未成為歌詞的完整文章／文案／文件內容。請深度提煉文章的核心主旨、情感轉折與關鍵意象，將散文式的敘述濃縮改編成「極具音樂性、節奏感與押韻韻腳的可演唱歌詞」。";

      const promptText = `你是一位華語與國際頂級作詞家與音樂製作人。
${modeInstruction}

【目標音樂設定】
- 曲風體系：${sys.name}（${sys.enName}）
- 速度與拍號：${state.bpm} BPM ｜ ${state.timeSignature}
- 核心情緒氛圍：${state.moods.join("、")}
- 詞曲格律要求：${state.lyricPattern}
- 押韻聲韻學要求：${state.rhymeAndProsody}

【必須嚴格遵循的曲式段落順序（請逐段寫出對應的 [編號. 段落名稱] 標籤與歌詞）】
${partsList}

請嚴格只輸出一段合法的 JSON（不要 markdown 標記或額外說明），格式如下：
{
  "suggestedSongTitle": "依據文章靈魂提煉出的最貼切新歌名",
  "extractedKeywords": ["核心關鍵詞1", "核心關鍵詞2", "核心關鍵詞3", "核心關鍵詞4"],
  "articleSummary": "一句話精準摘要原文章核心主題與改編亮點（50字以內）",
  "adaptedLyrics": "完整可演唱歌詞（必須包含上述所有曲式段落標籤，且每段歌詞皆具備音樂韻律與押韻）"
}

${hasText ? `【待改編的原始文章／文案內容】\n${articleSource.rawText.slice(0, 14000)}` : "【待改編的原始文件】請直接閱讀我隨附的 PDF 文件完整內容並改編成歌詞。"}`;

      const contentParts = [{ text: promptText }];
      if (hasPdf) {
        contentParts.push({
          inline_data: {
            mime_type: articleSource.pdfMimeType || "application/pdf",
            data: articleSource.pdfBase64
          }
        });
      }

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: contentParts }],
          generationConfig: {
            temperature: 0.65,
            responseMimeType: "application/json"
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `HTTP ${response.status}`);
      }

      const result = await response.json();
      const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const cleanJsonText = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      const parsed = JSON.parse(cleanJsonText);

      if (parsed.suggestedSongTitle) {
        state.songTitle = parsed.suggestedSongTitle;
        uploadedAudio.geminiAppliedTitle = state.songTitle;
      }
      if (Array.isArray(parsed.extractedKeywords) && parsed.extractedKeywords.length) {
        state.selectedKeywords = parsed.extractedKeywords;
        uploadedAudio.geminiAppliedKeywords = state.selectedKeywords.join("、");
      }
      if (parsed.adaptedLyrics) {
        state.generatedLyrics = parsed.adaptedLyrics;
        state.lyricsManuallyEdited = true;
        state.formOrderModified = false;
      }
      articleSource.lastSummary = parsed.articleSummary || `已由 ${selectedModel} 完成文章深度改編`;
      articleSource.lastEngineUsed = `Gemini AI (${selectedModel})`;
      articleSource.isGenerating = false;

      if (!isLyricMode()) {
        setMode("lyric_adv");
      }
      state.step = 4;
      renderPanel();
      drawWaveformCanvas();
      showToast(`🧠 ${selectedModel} 已將文章深度改編為完整歌詞，並同步歌名與關鍵詞！`);
    } catch (err) {
      articleSource.isGenerating = false;
      renderPanel();
      alert("Gemini 文章轉歌詞失敗：" + err.message);
    }
  }

  function renderArticleToLyricsCard() {
    if (!isLyricMode()) return "";
    const hasKey = Boolean((uploadedAudio.geminiApiKey || "").trim());
    return `
      <div class="section-block info-card" style="border:1px solid rgba(255,109,51,0.38); background:linear-gradient(135deg, rgba(255,109,51,0.06) 0%, #161616 100%);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
          <h4 style="margin:0; color:var(--accent);">📄 文章 / 文件（.txt / .docx / .pdf）/ 文案 / 網址 轉歌詞工作室</h4>
          <span style="font-size:12px; padding:3px 10px; border-radius:999px; background:${hasKey ? 'rgba(255,109,51,0.2)' : '#252525'}; color:${hasKey ? '#ffb08e' : '#aaa'};">
            ${hasKey ? '🧠 已偵測 API Key：將使用 Gemini AI 深度改編' : '⚡ 離線模式：未填 API Key 將自動走本機提煉生成'}
          </span>
        </div>
        <div style="font-size:12.5px; color:var(--text-secondary); margin-bottom:10px;">
          匯入尚未成詞的文章、故事、企劃書或網頁連結，系統會自動提煉主題關鍵詞、建議新歌名，並依照曲風與步驟 4 曲式順序改編為押韻歌詞。
        </div>

        <!-- Source Mode Tabs -->
        <div class="pill-group" style="margin-bottom:12px;">
          <button type="button" class="pill-btn ${articleSource.activeTab === 'file' ? 'active' : ''}" onclick="setArticleTab('file')">📂 上傳文件（.txt / .docx / .pdf）</button>
          <button type="button" class="pill-btn ${articleSource.activeTab === 'paste' ? 'active' : ''}" onclick="setArticleTab('paste')">📝 貼上文章 / 文案 / 現成歌詞</button>
          <button type="button" class="pill-btn ${articleSource.activeTab === 'url' ? 'active' : ''}" onclick="setArticleTab('url')">🌐 輸入網址連結（URL）</button>
        </div>

        ${articleSource.activeTab === 'file' ? `
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:10px; padding:12px; border-radius:10px; border:1px dashed #444; background:#141414;">
            <label class="btn-primary" style="cursor:pointer; margin:0;">
              📎 選擇 .txt / .docx / .pdf 檔案
              <input type="file" accept=".txt,.md,.docx,.pdf" style="display:none;" onchange="handleArticleFileUpload(this.files[0]); this.value='';" />
            </label>
            <span style="font-size:13px; color:var(--text-secondary);">
              ${articleSource.isExtracting
                ? '⏳ 正在解析文件文字內容...'
                : (articleSource.sourceName && articleSource.activeTab === 'file'
                    ? `已載入：<strong>${escapeHtml(articleSource.sourceName)}</strong>`
                    : '支援純文字檔（.txt）、Word 文件（.docx）與 PDF 文件（.pdf）')}
            </span>
          </div>
        ` : ''}

        ${articleSource.activeTab === 'url' ? `
          <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
            <input type="text" class="text-input" style="margin-bottom:0; flex:1; min-width:220px;"
                   placeholder="貼上公開文章或網頁網址（例如：https://...）"
                   value="${escapeHtml(articleSource.urlInput)}"
                   oninput="articleSource.urlInput=this.value;" />
            <button type="button" class="btn-secondary" onclick="fetchArticleFromUrl()" ${articleSource.isExtracting ? 'disabled' : ''}>
              ${articleSource.isExtracting ? '⏳ 擷取中...' : '🌐 擷取網頁正文'}
            </button>
          </div>
        ` : ''}

        <div class="section-label" style="font-size:12.5px;">
          已萃取／待改編文章內容預覽（可直接編輯或貼上文字，目前 ${articleSource.rawText.length} 字）：
        </div>
        <textarea class="textarea-input" rows="4" style="min-height:105px; font-size:13.5px; margin-bottom:10px;"
                  placeholder="在此直接貼上文章段落、散文故事、品牌文案或現成歌詞，或透過上方按鈕上傳 .txt / .docx / .pdf / 網址自動填入..."
                  oninput="articleSource.rawText=this.value;">${escapeHtml(articleSource.rawText)}</textarea>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; font-size:12.5px;">
            <span style="color:var(--text-secondary);">改編方式：</span>
            <button type="button" class="pill-btn ${articleSource.conversionMode === 'adapt_article' ? 'active' : ''}"
                    style="padding:4px 10px; font-size:12px;"
                    onclick="articleSource.conversionMode='adapt_article'; renderPanel();">
              ✨ 文章提煉轉歌詞（散文／企劃／網頁）
            </button>
            <button type="button" class="pill-btn ${articleSource.conversionMode === 'rewrite_rhyme' ? 'active' : ''}"
                    style="padding:4px 10px; font-size:12px;"
                    onclick="articleSource.conversionMode='rewrite_rhyme'; renderPanel();">
              🔄 同格律二創改寫（現成歌詞仿寫）
            </button>
          </div>

          <button type="button" class="btn-primary" onclick="generateLyricsFromArticle()" ${articleSource.isGenerating ? 'disabled' : ''}>
            ${articleSource.isGenerating
              ? '⏳ 正在將文章改編為歌詞...'
              : (hasKey ? '🧠 Gemini AI 深度改編為歌詞（自動跳轉步驟 4）' : '⚡ 離線提煉生成歌詞（自動跳轉步驟 4）')}
          </button>
        </div>

        ${articleSource.lastSummary ? `
          <div style="margin-top:10px; padding:8px 12px; border-radius:8px; background:rgba(255,109,51,0.12); font-size:12.5px; color:#ffd6c4;">
            ✅ <strong>${escapeHtml(articleSource.lastEngineUsed)}</strong>：${escapeHtml(articleSource.lastSummary)}
          </div>
        ` : ''}
      </div>
    `;
  }

  // =========================================================================
  // 9. DYNAMIC PANEL RENDERER (STEPS 1 TO 5)
  // =========================================================================
  function renderGlobalAppliedBanner() {
    if (!uploadedAudio.lastAppliedReport) return "";
    const rowsHtml = uploadedAudio.lastAppliedReport.map(r => `
      <tr>
        <td><strong>${escapeHtml(r.item)}</strong></td>
        <td style="color:#f3f3f3;">${escapeHtml(r.value)}</td>
        <td style="color:#a0a0a0;">${escapeHtml(r.location)}</td>
        <td><button class="btn-secondary" style="padding:4px 10px; font-size:12px;" onclick="goStep(${r.step})">步驟 ${r.step}</button></td>
      </tr>
    `).join("");

    return `
      <div style="margin-bottom:20px; background:linear-gradient(135deg, rgba(255,109,51,0.12) 0%, #141414 100%); border:1px solid var(--accent); border-radius:12px; padding:14px 16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="font-size:14.5px; font-weight:700; color:var(--accent); display:flex; align-items:center; gap:8px;">
            <span>📋 Gemini AI 深度解析「全數套用項目總覽」（共 28 項深度音樂元素｜全頁同步顯示）</span>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn-secondary" style="padding:5px 12px; font-size:12px;" onclick="uploadedAudio.reportExpanded=!uploadedAudio.reportExpanded; renderPanel(); drawWaveformCanvas();">
              ${uploadedAudio.reportExpanded ? '🔼 收合對照表' : '🔽 展開 28 項完整對照表'}
            </button>
            <button class="btn-secondary" style="padding:5px 10px; font-size:12px;" onclick="uploadedAudio.lastAppliedReport=null; renderPanel(); drawWaveformCanvas();" title="清除此份解析紀錄">✕</button>
          </div>
        </div>
        ${uploadedAudio.reportExpanded ? `
          <div style="overflow-x:auto; margin-top:12px;">
            <table class="guide-table" style="margin-bottom:0; font-size:12.5px;">
              <thead>
                <tr>
                  <th style="width:155px;">套用項目</th>
                  <th>AI 解析並寫入的實際內容</th>
                  <th style="width:230px;">在 App 的哪裡查看</th>
                  <th style="width:82px;">跳轉</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderAppliedFieldLabel(baseLabel, reportIndex, extraSuffix = "") {
    if (isAdvMode() && uploadedAudio.lastAppliedReport && uploadedAudio.lastAppliedReport[reportIndex]) {
      const val = uploadedAudio.lastAppliedReport[reportIndex].value;
      return `${baseLabel} 已經套用Gemini AI 深度解析 <span style="color:var(--accent); font-weight:700;">${escapeHtml(val)}</span>${extraSuffix}`;
    }
    return `${baseLabel}${extraSuffix}`;
  }

  function renderOptionAiBadge(indices) {
    if (!uploadedAudio.lastAppliedReport) return "";
    const matched = indices.map(idx => uploadedAudio.lastAppliedReport[idx]).filter(Boolean);
    if (!matched.length) return "";
    return `
      <div style="margin:6px 0 10px; padding:8px 12px; border-radius:8px; background:rgba(255,109,51,0.1); border-left:3px solid var(--accent); font-size:12.5px; color:#ffd6c4;">
        ${matched.map(m => `<div>🤖 <strong>AI 已套用【${escapeHtml(m.item)}】</strong>：${escapeHtml(m.value)}</div>`).join("")}
      </div>
    `;
  }

  function renderPanel() {
    try {
      updateSummaryBox();
      const panel = document.getElementById("panelContent");
      const sys = currentSystem();

      if (state.step === 1) {
        const catNames = Object.keys(sys.themeCategories);
        const currentWords = sys.themeCategories[state.themeCategory] || [];

        panel.innerHTML = `
          <div class="panel-header">
            <div class="panel-title">${state.mode === 'lyric_basic' ? '1 構想與曲風元素(含歌詞初階)' : (state.mode === 'inst_basic' ? '1 選擇四大曲風資料庫(純音樂初階)' : (state.mode === 'lyric_adv' ? '1 音檔上傳與曲風元素(含歌詞高階)' : '1 音檔上傳與曲風元素(純音樂高階)'))}</div>
            <div class="panel-subtitle">${state.mode === 'lyric_basic'
              ? '請先選擇目標音樂元素體系（四大曲風資料庫），並決定新歌名與主題關鍵詞。'
              : (state.mode === 'inst_basic'
                ? '請先選擇目標音樂元素體系（四大曲風資料庫），並決定新曲名稱與主題關鍵詞。'
                : '可上傳自己的參考音檔（華語 / K-Pop / 美國流行 / 古典樂）自動提取元素，或直接從下方四大體系開始。')}</div>
          </div>

          ${renderGlobalAppliedBanner()}
          ${isAdvMode() ? `
          <!-- Audio Upload & Dual-Track Extraction Studio -->
          <div class="audio-dropzone" id="audioDropzone"
               ondragover="event.preventDefault(); this.classList.add('dragover');"
               ondragleave="this.classList.remove('dragover');"
               ondrop="event.preventDefault(); this.classList.remove('dragover'); handleAudioFileUpload(event.dataTransfer.files[0]);">
            <div class="dropzone-top">
              <div>
                <div style="font-size:15px; font-weight:700; color:var(--text-primary);">
                  🎵 上傳參考音檔提取音樂元素（支援 MP3 / WAV / M4A / FLAC）
                </div>
                <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">
                  ${uploadedAudio.fileName
                    ? `已載入：<strong>${escapeHtml(uploadedAudio.fileName)}</strong>（${uploadedAudio.durationSec.toFixed(1)} 秒）`
                    : '拖曳任意華語經典、韓國 K-Pop、美國流行或古典樂音檔至此，自動生成波形與聲學參數'}
                </div>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn-secondary" onclick="openGuideModal('prompt')" title="免 API Key 也可複製萬用指令給 Gemini 對話框解析">
                  💬 對話框指令法（免 Key）
                </button>
                ${uploadedAudio.objectUrl ? `
                  <button class="btn-secondary" onclick="toggleUploadedFilePlayback()">
                    ${uploadedAudio.isPlayingFile ? '⏸️ 暫停原曲' : '▶️ 試聽原曲'}
                  </button>
                ` : ''}
                <label class="btn-primary" style="cursor:pointer;">
                  📂 選擇音檔上傳
                  <input type="file" accept="audio/*" style="display:none;" onchange="handleAudioFileUpload(this.files[0]); this.value='';" />
                </label>
              </div>
            </div>

            ${uploadedAudio.peaks.length ? `
              <div class="waveform-wrap">
                <canvas id="waveformCanvas"></canvas>
                <div class="acoustic-metrics-bar">
                  <div class="metric-chip"><span>偵測速度（Tempo）</span><strong>${uploadedAudio.metrics.bpm} BPM</strong></div>
                  <div class="metric-chip"><span>動態範圍（Dynamic）</span><strong>${uploadedAudio.metrics.dynamicRangeDb} dB</strong></div>
                  <div class="metric-chip"><span>頻譜明亮度</span><strong>${uploadedAudio.metrics.brightnessHz} Hz</strong></div>
                  <div class="metric-chip"><span>自動曲風判定</span><strong>${uploadedAudio.metrics.suggestedSystemName}</strong></div>
                </div>
              </div>

              <div class="dual-engine-actions">
                <button class="btn-secondary" onclick="applyOfflineAcousticExtraction()">
                  ⚡ 軌道 A：一鍵套用離線聲學參數（免 API Key）
                </button>
                <div class="api-key-inline">
                  <input type="password" placeholder="輸入 Gemini API Key（以 AIza 開頭）"
                         value="${escapeHtml(uploadedAudio.geminiApiKey)}"
                         oninput="saveApiKey(this.value)" />
                  <select class="select-input" onchange="saveGeminiModel(this.value)" title="選擇 Gemini 解析模型">
                    <option value="gemini-3.1-pro-preview" ${uploadedAudio.geminiModel === 'gemini-3.1-pro-preview' ? 'selected' : ''}>gemini-3.1-pro-preview</option>
                    <option value="gemini-3-flash-preview" ${uploadedAudio.geminiModel === 'gemini-3-flash-preview' ? 'selected' : ''}>gemini-3-flash-preview</option>
                  </select>
                  <button class="btn-primary" onclick="runGeminiDeepAnalysis()" ${uploadedAudio.isAnalyzingGemini ? 'disabled' : ''}>
                    ${uploadedAudio.isAnalyzingGemini ? '⏳ 解析中...' : '🧠 軌道 B：Gemini AI 深度解析'}
                  </button>
                </div>
              </div>
            ` : ''}

            <div class="byok-notice">
              <span>🔒 <strong>隱私與模型說明：</strong>預設已設為高免費額度 <code>gemini-3-flash-preview</code>（可於選單切換至 3.1 Pro）；金鑰僅存於本機 <code>localStorage</code>，上傳 GitHub 公開後他人無法看到。</span>
              <span>
                <a onclick="openGuideModal('apikey')">如何取得 API Key？</a> ｜ 
                <a onclick="openGuideModal('permissions')">多人共用權限說明</a>
              </span>
            </div>
          </div>
          ` : ''}

          ${(!isAdvMode() && isLyricMode()) ? `
            <div class="section-block info-card" style="padding:12px 16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <span style="font-size:13px; color:var(--text-secondary);">🔑 <strong>選填 Gemini API Key</strong>（填入後「文章／文件／網址轉歌詞」將自動啟用 Gemini AI 深度改編；不填則走離線生成）：</span>
                <div class="api-key-inline">
                  <input type="password" placeholder="輸入 Gemini API Key（以 AIza 開頭）"
                         value="${escapeHtml(uploadedAudio.geminiApiKey)}"
                         oninput="saveApiKey(this.value)" />
                  <select class="select-input" onchange="saveGeminiModel(this.value)">
                    <option value="gemini-3.1-pro-preview" ${uploadedAudio.geminiModel === 'gemini-3.1-pro-preview' ? 'selected' : ''}>gemini-3.1-pro-preview</option>
                    <option value="gemini-3-flash-preview" ${uploadedAudio.geminiModel === 'gemini-3-flash-preview' ? 'selected' : ''}>gemini-3-flash-preview</option>
                  </select>
                </div>
              </div>
            </div>
          ` : ''}
          ${renderArticleToLyricsCard()}

          <div class="section-block">
            <div class="section-label">${!isAdvMode() ? '請選擇目標音樂元素體系（四大曲風資料庫）' : renderAppliedFieldLabel('或直接選擇目標音樂元素體系（四大曲風資料庫）', 1)}</div>
            <div class="genre-cards-grid">
              ${Object.values(GENRE_SYSTEMS).map(g => `
                <div class="genre-card ${state.systemId === g.id ? 'active' : ''}" onclick="selectGenreSystem('${g.id}')">
                  <div class="genre-card-top">
                    <span class="genre-card-title">${g.icon} ${g.name}</span>
                    ${state.systemId === g.id ? '<span style="color:var(--accent);font-size:12px;">● 已選</span>' : ''}
                  </div>
                  <div class="genre-card-sub">${g.desc}</div>
                </div>
              `).join("")}
            </div>

            <div class="section-label subgenre-select-label" style="margin-top:12px;">
              ${!isAdvMode() ? `請選擇「${sys.name}」經典編曲子流派（共 ${sys.presets.length} 種常用選項）` : `請選擇「${sys.name}」經典編曲子流派（共 ${sys.presets.length} 種常用選項／或匯入 JSON）`}
            </div>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
              <select class="select-input" style="flex:1; min-width:240px; margin-bottom:0;"
                      aria-label="選擇經典編曲子流派"
                      onchange="loadGenrePreset('${sys.id}', false, this.value)">
                ${sys.presets.map((p, idx) => `
                  <option value="${escapeAttr(p.id)}" ${state.presetId === p.id ? 'selected' : ''}>
                    ${String(idx + 1).padStart(2, '0')}. ${escapeHtml(p.label)}
                  </option>
                `).join("")}
              </select>
              ${isAdvMode() ? '<button class="btn-secondary" style="white-space:nowrap;" onclick="openJsonModal()">📥 匯入 / 檢視 JSON 元素</button>' : ''}
            </div>
          </div>

          <div class="section-block">
            <button class="btn-primary" onclick="triggerOneClickInspiration()">
              🎲 一鍵靈感（隨機新歌名與 3 個主題關鍵詞）
            </button>
          </div>

          ${isAdvMode() ? `
            <div class="section-block info-card">
              <h4>🏛️ 原曲風格定位與時代美學（Era & Aesthetics）</h4>
              ${renderOptionAiBadge([2, 3])}
              <div class="two-col">
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('原曲風格與魅力簡述', 2)}</div>
                  <textarea class="textarea-input" rows="3" style="min-height:92px; line-height:1.55;" oninput="state.sourceLabel=this.value; updateSummaryBox();">${escapeHtml(state.sourceLabel)}</textarea>
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('時代美學與製作流派', 3)}</div>
                  <textarea class="textarea-input" rows="3" style="min-height:92px; line-height:1.55;" oninput="state.eraAesthetics=this.value;">${escapeHtml(state.eraAesthetics)}</textarea>
                </div>
              </div>
            </div>
          ` : ''}

          <div class="section-block">
            <div class="section-label">${(isAdvMode() && uploadedAudio.geminiAppliedTitle)
              ? `新歌名 已經套用Gemini AI 深度解析 <span style="color:var(--accent); font-weight:700;">${escapeHtml(uploadedAudio.geminiAppliedTitle)}</span>`
              : (isLyricMode() ? '新歌名' : '新曲名稱')}${(state.systemId === 'kpop' && isLyricMode()) ? ' <span class="section-hint">（已為韓國 K-Pop 全部選項附上中文歌名翻譯）</span>' : ''}</div>
            ${renderOptionAiBadge([4, 5])}
            <input type="text" class="text-input" value="${escapeHtml(state.songTitle)}"
                   placeholder="輸入新歌名，或點選下方靈感標籤"
                   oninput="state.songTitle = this.value; updateSummaryBox();" />
            <div class="pill-group">
              ${sys.titlePool.map(t => `
                <button class="pill-btn ${state.songTitle === t ? 'active' : ''}"
                        onclick="state.songTitle='${escapeAttr(t)}'; renderPanel(); drawWaveformCanvas();">
                  ${escapeHtml(t)}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="section-block">
            <div class="section-label">${(isAdvMode() && uploadedAudio.geminiAppliedKeywords)
              ? `主題靈感庫 已經套用Gemini AI 深度解析 <span style="color:var(--accent); font-weight:700;">${escapeHtml(uploadedAudio.geminiAppliedKeywords)}</span> <span class="section-hint">（已選 ${state.selectedKeywords.length} 個）</span>`
              : `主題靈感庫 <span class="section-hint">先選分類，再點選關鍵詞加入故事（已選 ${state.selectedKeywords.length} 個）</span>`}</div>
            <div class="pill-group" style="margin-bottom:12px;">
              ${catNames.map((cat, idx) => `
                <button type="button" class="pill-btn ${state.themeCategory === cat ? 'active' : ''}"
                        onclick="selectThemeCategory('${escapeAttr(cat)}')">
                  ${idx + 1}. ${escapeHtml(cat)}
                </button>
              `).join("")}
            </div>

            <div class="section-label subgenre-select-label" style="margin-top:8px;">
              請選擇「${escapeHtml(state.themeCategory)}」最常用次選項（共 ${currentWords.length} 種選項，選取即加入故事）
            </div>
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:12px;">
              <select id="themeKeywordSelect" class="select-input" style="flex:1; min-width:240px; margin-bottom:0;"
                      aria-label="請選擇「${escapeAttr(state.themeCategory)}」最常用次選項"
                      onchange="addThemeKeywordFromDropdown(this.value)">
                ${currentWords.map((w, idx) => {
                  const active = state.selectedKeywords.includes(w);
                  const isCurr = (state.themeDropdownWord === w) || (!currentWords.includes(state.themeDropdownWord) && idx === 0);
                  return `<option value="${escapeAttr(w)}" ${isCurr ? 'selected' : ''}>${String(idx + 1).padStart(2, '0')}. ${active ? '✓ ' : ''}${escapeHtml(w)}</option>`;
                }).join("")}
              </select>
              <button type="button" class="btn-secondary" style="white-space:nowrap;" onclick="addCurrentDropdownThemeKeyword()">
                ➕ 加入此選項
              </button>
            </div>

            <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px;">
              <span style="font-size:12.5px; color:var(--text-secondary); font-weight:600;">已選故事關鍵詞（點擊可移除）：</span>
              ${state.selectedKeywords.length
                ? state.selectedKeywords.map(k => `<button type="button" class="pill-btn active" style="padding:5px 11px; font-size:12.5px;" onclick="toggleKeyword('${escapeAttr(k)}')" title="點擊移除此關鍵詞">✓ ${escapeHtml(k)} ✕</button>`).join("")
                : '<span style="font-size:12.5px; color:var(--text-muted);">（尚未選取，請從上方下拉選單挑選次選項）</span>'}
            </div>
          </div>

          <div id="mobileDnaSlot" class="mobile-dna-slot"></div>

          ${renderFooterNav(false, true)}
        `;
        requestAnimationFrame(drawWaveformCanvas);
      } else if (state.step === 2) {
        const allMoods = ["深沉哀婉", "懷舊電影感", "霸氣自信", "未來賽博感", "Y2K 復古夢幻", "午夜馳騁", "慵懶性感", "史詩悲壯", "莊嚴理性", "詩意唯美"];
        const allHarmony = ["大調底色轉關係小調", "弗里吉亞異國半音張力", "Maj9 / Min9 夢幻爵士和弦", "I-V-vi-IV 冠軍四和弦", "半音階和聲遊走", "卡農與賦格對位", "中國五聲音階旋律"];

        panel.innerHTML = `
          <div class="panel-header">
            <div class="panel-title">2 曲風情緒、旋律與和聲進行 ${isAdvMode() ? '<span class="tag-advanced">高階樂理與律動控制</span>' : ''}</div>
            <div class="panel-subtitle">繼承「${sys.name}」的節奏微時間感、情緒張力曲線、和弦級數與旋律跳進輪廓。</div>
          </div>

          ${renderGlobalAppliedBanner()}
          <div class="two-col section-block">
            <div class="info-card">
              <h4>⏱️ 速度（BPM）、拍號與微時間律動</h4>
              ${renderOptionAiBadge([6, 7, 8])}
              <div class="slider-row">
                <div class="slider-header">
                  <span>${renderAppliedFieldLabel('基礎速度（Tempo）', 6)}</span>
                  <strong style="color:var(--accent);">${state.bpm} BPM</strong>
                </div>
                <input type="range" min="50" max="165" value="${state.bpm}"
                       oninput="state.bpm=Number(this.value); this.previousElementSibling.lastElementChild.textContent=this.value+' BPM'; updateSummaryBox();" />
              </div>
              ${(() => {
                const tsOpts = (sys.timeSignatureOptions && sys.timeSignatureOptions.length)
                  ? sys.timeSignatureOptions
                  : ["4/4 拍（Rubato 彈性律動）", "4/4 拍（UK Garage 2-Step 碎拍）", "4/4 拍（Disco-Pop 律動）", "4/4 拍（慵懶 Swing 搖擺感）", "3/4 拍（浪漫派圓舞曲感）"];
                const activeTs = tsOpts.includes(state.timeSignature) ? state.timeSignature : tsOpts[0];
                return `
                  <div class="section-label subgenre-select-label" style="font-size:13px; margin-top:4px;">
                    ${renderAppliedFieldLabel(`請選擇「${escapeHtml(sys.name)}」拍號與基礎律動（共 ${tsOpts.length} 種選項）`, 7)}
                  </div>
                  <select id="timeSignatureSelect" class="select-input" style="margin-bottom:12px;"
                          aria-label="請選擇「${escapeAttr(sys.name)}」拍號與基礎律動"
                          onchange="setTimeSignatureFromDropdown(this.value)">
                    ${tsOpts.map((ts, i) => `
                      <option value="${escapeAttr(ts)}" ${activeTs === ts ? 'selected' : ''}>${String(i + 1).padStart(2, '0')}. ${escapeHtml(ts)}</option>
                    `).join("")}
                  </select>
                `;
              })()}
              ${isAdvMode() ? `
                <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('微時間律動感（Groove Pocket）', 8)}</div>
                <input type="text" class="text-input" value="${escapeHtml(state.groovePocket)}" oninput="state.groovePocket=this.value;" />
              ` : ''}
            </div>

            <div class="info-card">
              <h4>🎭 ${renderAppliedFieldLabel('核心情緒氛圍（可複選）', 9)}</h4>
              ${renderOptionAiBadge([9, 10])}
              ${(() => {
                const moodOpts = (sys.moodOptions && sys.moodOptions.length) ? sys.moodOptions : allMoods;
                const currMood = (state.moodDropdownVal && moodOpts.includes(state.moodDropdownVal))
                  ? state.moodDropdownVal
                  : (moodOpts.find(m => !state.moods.includes(m)) || moodOpts[0]);
                return `
                  <div class="section-label subgenre-select-label" style="font-size:13px; margin-top:4px;">
                    請選擇「${escapeHtml(sys.name)}」常用情緒氛圍（共 ${moodOpts.length} 種選項，選取即加入複選）
                  </div>
                  <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:12px;">
                    <select id="moodSelectDropdown" class="select-input" style="flex:1; min-width:210px; margin-bottom:0;"
                            aria-label="請選擇「${escapeAttr(sys.name)}」常用情緒氛圍"
                            onchange="addMoodFromDropdown(this.value)">
                      ${moodOpts.map((m, i) => {
                        const active = state.moods.includes(m);
                        return `<option value="${escapeAttr(m)}" ${currMood === m ? 'selected' : ''}>${String(i + 1).padStart(2, '0')}. ${active ? '✓ ' : ''}${escapeHtml(m)}</option>`;
                      }).join("")}
                    </select>
                    <button type="button" class="btn-secondary" style="white-space:nowrap;" onclick="addCurrentDropdownMood()">
                      ➕ 加入情緒
                    </button>
                  </div>
                  <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
                    <span style="font-size:12.5px; color:var(--text-secondary); font-weight:600;">已選情緒氛圍（點擊可移除）：</span>
                    ${state.moods.length
                      ? state.moods.map(m => `<button type="button" class="pill-btn active" style="padding:5px 11px; font-size:12.5px;" onclick="toggleArrayItem('moods', '${escapeAttr(m)}')" title="點擊移除此情緒">✓ ${escapeHtml(m)} ✕</button>`).join("")
                      : '<span style="font-size:12.5px; color:var(--text-muted);">（尚未選取，請從上方選單挑選情緒氛圍）</span>'}
                  </div>
                `;
              })()}
              ${isAdvMode() ? `
                <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('全曲情緒張力推進曲線（Emotional Arc）', 10)}</div>
                <input type="text" class="text-input" value="${escapeHtml(state.emotionalArc)}" oninput="state.emotionalArc=this.value;" />
              ` : ''}
            </div>
          </div>

          <div class="section-block info-card">
            <h4>🎹 調性色彩、和弦進行級數與旋律跳進</h4>
            ${renderOptionAiBadge([11, 12, 13])}
            <div class="two-col">
              <div>
                <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('主調性與調式色彩', 11)}</div>
                <input type="text" class="text-input" value="${escapeHtml(state.keyHarmony)}"
                       oninput="state.keyHarmony=this.value; updateSummaryBox();" />
              </div>
              ${isAdvMode() ? `
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('核心和弦進行級數（Chord Progression）', 12)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.chordProgression)}"
                         oninput="state.chordProgression=this.value;" />
                </div>
              ` : '<div></div>'}
            </div>
            <div class="pill-group" style="margin-bottom:12px;">
              ${allHarmony.map(h => {
                const active = state.harmonyTags.includes(h);
                return `<button class="pill-btn ${active ? 'active' : ''}" onclick="toggleArrayItem('harmonyTags', '${h}')">${h}</button>`;
              }).join("")}
            </div>
            ${isAdvMode() ? `
              <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('旋律線條輪廓與音程跳進（Melody Contour & Intervals）', 13)}</div>
              <input type="text" class="text-input" value="${escapeHtml(state.melodyContour)}" oninput="state.melodyContour=this.value;" />
            ` : ''}
          </div>

          ${renderFooterNav(true, true)}
        `;
      } else if (state.step === 3) {
        const vocalPresets = [
          "女中低音（Contralto）絲絨胸聲＋延遲顫音",
          "氣聲 R&B 轉音（Melisma）＋戲曲韻味咬字",
          "高音 Belting 爆發＋冷豔態度 Rap＋多聲部和聲",
          "自然氣聲吟唱（Breathy Natural Vocal）",
          "流行真假音流暢切換（Falsetto Flip）",
          "戲劇女高音 / 次女高音美聲（Bel Canto Operatic）"
        ];
        const instrumentPool = [
          "原聲平台鋼琴", "獨奏小提琴（滑音）", "大型弦樂群", "長笛（句尾點綴）",
          "超鋸齒波合成器（Supersaw）", "失真 808 重低音", "UK Garage 碎拍鼓組",
          "Fender Rhodes 電鋼琴", "放克電貝斯", "史坦威平台鋼琴獨奏", "法國號（French Horn）", "大鍵琴（Harpsichord）"
        ];

        panel.innerHTML = `
          <div class="panel-header">
            <div class="panel-title">${isLyricMode() ? '3 人聲聲學、配器編制與混音音場' : '3 主奏器樂、對位織體與聲場聲學'} ${isAdvMode() ? '<span class="tag-advanced">高階聲學與編曲全參數</span>' : ''}</div>
            <div class="panel-subtitle">${isLyricMode()
              ? '完整設定演唱者聲區、胸腔共鳴、唱腔技巧、咬字合音，以及伴奏配器與混音音場。'
              : '專注於純音樂的核心主奏樂器、演奏技法、副旋律對位、織體密度與音樂廳聲場。'}</div>
          </div>

          ${renderGlobalAppliedBanner()}
          ${isLyricMode() ? `
            <div class="section-block info-card">
              <h4>🎤 ${renderAppliedFieldLabel('人聲聲線與演唱技巧', 14)}</h4>
              ${renderOptionAiBadge([14, 15, 16, 17])}
              <div class="pill-group" style="margin-bottom:12px;">
                ${vocalPresets.map(v => `
                  <button class="pill-btn ${state.vocalStyle === v ? 'active' : ''}"
                          onclick="state.vocalStyle='${v}'; renderPanel();">
                    ${v}
                  </button>
                `).join("")}
              </div>
              <input type="text" class="text-input" value="${escapeHtml(state.vocalStyle)}" oninput="state.vocalStyle=this.value; updateSummaryBox();" />
              ${isAdvMode() ? `
                <div class="two-col" style="margin-top:8px;">
                  <div class="slider-row">
                    <div class="slider-header"><span>${renderAppliedFieldLabel('胸腔共鳴比例與音域跨度', 15)}</span><strong style="color:var(--accent);">${state.chestRatio}%</strong></div>
                    <input type="range" min="20" max="95" value="${state.chestRatio}"
                           oninput="state.chestRatio=Number(this.value); this.previousElementSibling.lastElementChild.textContent=this.value+'%';" />
                  </div>
                  <div>
                    <div class="section-label" style="font-size:13px;">目標音域跨度（Vocal Range）</div>
                    <input type="text" class="text-input" value="${escapeHtml(state.vocalRange)}" oninput="state.vocalRange=this.value;" />
                  </div>
                </div>
                <div class="two-col">
                  <div>
                    <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('細部唱腔與裝飾音技巧（Vibrato / Melisma）', 16)}</div>
                    <input type="text" class="text-input" value="${escapeHtml(state.vocalTechniques)}" oninput="state.vocalTechniques=this.value;" />
                  </div>
                  <div>
                    <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('咬字發音與和聲疊錄層次', 17)}</div>
                    <input type="text" class="text-input" value="${escapeHtml(state.vocalDiction)}" oninput="state.vocalDiction=this.value;" />
                  </div>
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">和聲編排與疊錄層次（Backing Vocals & Harmonies）</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.backingVocals)}" oninput="state.backingVocals=this.value;" />
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="section-block info-card">
              <h4>🎻 核心主奏樂器、演奏技法與聲部對位（純音樂模式專屬）</h4>
              ${renderOptionAiBadge([14, 15, 16, 17])}
              <div class="two-col">
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('核心主奏樂器與音色型號（Lead Solo Instrument）', 14)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.leadInstrument)}" oninput="state.leadInstrument=this.value; updateSummaryBox();" />
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('演奏技法與觸鍵／運弓表情（Articulation）', 15)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.playingArticulation)}" oninput="state.playingArticulation=this.value;" />
                </div>
              </div>
              <div class="two-col">
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('副旋律與聲部對位設計（Counter-Melody & Polyphony）', 16)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.counterMelody)}" oninput="state.counterMelody=this.value;" />
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('編曲織體密度演變（Arrangement Density）', 17)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.arrangementDensity)}" oninput="state.arrangementDensity=this.value;" />
                </div>
              </div>
            </div>
          `}

          <div class="section-block info-card">
            <h4>🎼 ${renderAppliedFieldLabel('核心伴奏樂器編制', 18)}</h4>
            ${renderOptionAiBadge([18, 19])}
            <div class="pill-group" style="margin-bottom:12px;">
              ${instrumentPool.map(inst => {
                const active = state.instruments.includes(inst);
                return `<button class="pill-btn ${active ? 'active' : ''}" onclick="toggleArrayItem('instruments', '${inst}')">${active ? '✓ ' : '+ '}${inst}</button>`;
              }).join("")}
            </div>
            ${isAdvMode() ? `
              <div class="two-col" style="margin-top:8px;">
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('低音線條與打擊節奏組（Bassline & Percussion）', 19)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.bassAndPercussion)}" oninput="state.bassAndPercussion=this.value;" />
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">全曲編曲層次密度（Orchestration Density）</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.arrangementDensity)}" oninput="state.arrangementDensity=this.value;" />
                </div>
              </div>
            ` : ''}
          </div>

          ${isAdvMode() ? `
            <div class="section-block info-card">
              <h4>🎛️ ${renderAppliedFieldLabel('高階混音年代聲學與殘響深度', 20)}</h4>
              ${renderOptionAiBadge([20, 21])}
              <input type="text" class="text-input" value="${escapeHtml(state.mixingStyle)}" oninput="state.mixingStyle=this.value;" />
              <div class="slider-row">
                <div class="slider-header"><span>空間殘響深度（Reverb / Hall Depth）</span><strong style="color:var(--accent);">${state.reverbLevel}%</strong></div>
                <input type="range" min="15" max="95" value="${state.reverbLevel}"
                       oninput="state.reverbLevel=Number(this.value); this.previousElementSibling.lastElementChild.textContent=this.value+'%';" />
              </div>
              <div class="two-col">
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('立體聲場定位與動態對比', 21)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.stereoImaging)}" oninput="state.stereoImaging=this.value;" />
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">全曲動態對比與響度落差（Dynamic Contrast）</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.dynamicContrast)}" oninput="state.dynamicContrast=this.value;" />
                </div>
              </div>
            </div>
          ` : ''}

          ${renderFooterNav(true, true)}
        `;
      } else if (state.step === 4) {
        panel.innerHTML = `
          <div class="panel-header">
            <div class="panel-title">${isLyricMode() ? '4 曲式結構、動機發展與同格律新詞' : '4 曲式時間軸、主題動機與高潮編排'}</div>
            <div class="panel-subtitle">${isLyricMode()
              ? `依據「${sys.name}」的段落時間軸、記憶點動機與押韻聲韻學，生成高度貼合原曲的全新歌詞。`
              : '完整呈現純演奏曲的段落時間軸、主題動機（Motif）發展與最高潮管弦／電子引爆設計。'}</div>
          </div>

          ${renderGlobalAppliedBanner()}
          <div class="section-block info-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
              <h4 style="margin:0;">📐 ${renderAppliedFieldLabel('曲式結構動態時間軸（Song Form）', 22)}</h4>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                ${isLyricMode() ? `
                  <button type="button" class="btn-primary" style="padding:5px 12px; font-size:12.5px;" onclick="generateStyleMatchedLyrics(true)">
                    ✨ 依最新曲式順序生成對應歌詞${state.formOrderModified ? '（順序已更新）' : ''}
                  </button>
                ` : ''}
                <button type="button" class="btn-secondary" style="padding:5px 10px; font-size:12px;" onclick="resetFormStructureToPreset()">↺ 還原曲風預設曲式</button>
              </div>
            </div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-bottom:10px;">
              點擊已啟用段落可「停用移出」，使用 ◀ / ▶ 調整段落前後順序，或從下方常用庫／自訂框加入新段落（共 ${state.formStructure.length} 個啟用段落）：
            </div>
            ${renderOptionAiBadge([22, 23, 24, 25])}

            <!-- Active Song Form Timeline Pills with Toggle & Reorder -->
            <div class="pill-group" style="margin-bottom:12px;">
              ${state.formStructure.map((part, idx) => `
                <div class="pill-btn active" style="display:inline-flex; align-items:center; gap:6px; padding:6px 10px;">
                  <span onclick="toggleFormPartActive(${idx})" title="點擊停用此段落" style="cursor:pointer;">✓ ${idx + 1}. ${escapeHtml(part)}</span>
                  <span style="display:inline-flex; gap:3px; margin-left:4px; border-left:1px solid rgba(255,109,51,0.4); padding-left:6px;">
                    ${idx > 0 ? `<button type="button" onclick="event.stopPropagation(); moveFormPart(${idx}, -1)" title="往前移" style="background:rgba(255,255,255,0.12); border:none; color:#fff; border-radius:4px; padding:1px 5px; cursor:pointer; font-size:11px;">◀</button>` : ''}
                    ${idx < state.formStructure.length - 1 ? `<button type="button" onclick="event.stopPropagation(); moveFormPart(${idx}, 1)" title="往後移" style="background:rgba(255,255,255,0.12); border:none; color:#fff; border-radius:4px; padding:1px 5px; cursor:pointer; font-size:11px;">▶</button>` : ''}
                    <button type="button" onclick="event.stopPropagation(); toggleFormPartActive(${idx})" title="停用此段落" style="background:rgba(255,80,80,0.22); border:none; color:#ffb4b4; border-radius:4px; padding:1px 5px; cursor:pointer; font-size:11px;">✕</button>
                  </span>
                </div>
              `).join("")}
            </div>

            ${state.disabledFormParts.length ? `
              <div style="margin-bottom:12px; padding:8px 10px; border-radius:8px; background:#141414; border:1px dashed #333;">
                <div style="font-size:12px; color:var(--text-secondary); margin-bottom:6px;">已停用段落（點擊可重新啟用加入時間軸）：</div>
                <div class="pill-group">
                  ${state.disabledFormParts.map((part, dIdx) => `
                    <button type="button" class="pill-btn" style="opacity:0.75;" onclick="restoreDisabledFormPart(${dIdx})">
                      + 重新啟用：${escapeHtml(part)}
                    </button>
                  `).join("")}
                </div>
              </div>
            ` : ''}

            <!-- Common Song Form Library -->
            <div class="section-label" style="font-size:13px; margin-top:6px;">常用曲式段落快速新增庫（點擊加入時間軸）</div>
            <div class="pill-group" style="margin-bottom:12px;">
              ${COMMON_FORM_PARTS.map(p => `
                <button type="button" class="pill-btn" onclick="addPresetFormPart('${escapeAttr(p)}')">+ ${escapeHtml(p)}</button>
              `).join("")}
            </div>

            <!-- Custom Song Form Segment Input -->
            <div class="section-label" style="font-size:13px;">自訂段落名稱（例如：薩克斯風獨奏間奏 / 清唱橋段）</div>
            <div style="display:flex; gap:8px; margin-bottom:${isAdvMode() ? '14px' : '4px'};">
              <input type="text" id="customFormPartInput" class="text-input" style="margin-bottom:0;"
                     placeholder="輸入自訂段落名稱，按 Enter 或點擊右側按鈕加入..."
                     onkeydown="if(event.key==='Enter'){ event.preventDefault(); addCustomFormPart(); }" />
              <button type="button" class="btn-primary" style="white-space:nowrap;" onclick="addCustomFormPart()">➕ 新增段落</button>
            </div>
            ${isAdvMode() ? `
              <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('全曲段落時間軸與小節配置（Section Timeline）', 23)}</div>
              <input type="text" class="text-input" value="${escapeHtml(state.sectionTimeline)}" oninput="state.sectionTimeline=this.value;" />
              <div class="two-col">
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('核心記憶點（Hook）或主題動機（Motif）發展', 24)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.hookAndMotif)}" oninput="state.hookAndMotif=this.value;" />
                </div>
                <div>
                  <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('全曲最高潮（Climax）編曲與和聲引爆設計', 25)}</div>
                  <input type="text" class="text-input" value="${escapeHtml(state.climaxDesign)}" oninput="state.climaxDesign=this.value;" />
                </div>
              </div>
            ` : ''}
          </div>

          ${isLyricMode() ? `
            ${renderArticleToLyricsCard()}
            <div class="section-block info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
                <h4 style="margin:0;">✍️ ${renderAppliedFieldLabel('同風格新詞工作區', 27)}</h4>
                <button class="btn-primary" onclick="generateStyleMatchedLyrics(true)">✨ 依最新曲式順序與格律重新生成新歌詞</button>
              </div>
              ${renderOptionAiBadge([26, 27])}
              ${isAdvMode() ? `
                <div class="two-col" style="margin-bottom:8px;">
                  <div>
                    <div class="section-label" style="font-size:13px;">${renderAppliedFieldLabel('詞曲句式格律與押韻聲韻', 26)}</div>
                    <input type="text" class="text-input" value="${escapeHtml(state.lyricPattern)}" oninput="state.lyricPattern=this.value;" />
                  </div>
                  <div>
                    <div class="section-label" style="font-size:13px;">押韻韻腳與母音共鳴聲韻（Rhyme & Prosody）</div>
                    <input type="text" class="text-input" value="${escapeHtml(state.rhymeAndProsody)}" oninput="state.rhymeAndProsody=this.value;" />
                  </div>
                </div>
              ` : ''}
              <textarea class="textarea-input" style="min-height:260px; font-size:14.5px;"
                        oninput="state.generatedLyrics=this.value; state.lyricsManuallyEdited=true;">${escapeHtml(state.generatedLyrics)}</textarea>
            </div>
          ` : `
            <div class="section-block info-card">
              <h4>🎼 ${renderAppliedFieldLabel('純演奏曲動態張力與聲部輪替指引', 26)}</h4>
              ${renderOptionAiBadge([26])}
              <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65;">
                系統已為純演奏曲《${escapeHtml(state.songTitle)}》整合主奏樂器（${escapeHtml(state.leadInstrument)}）、副旋律對位（${escapeHtml(state.counterMelody)}）與織體演變（${escapeHtml(state.arrangementDensity)}），可直接於下一步複製至 Suno / Udio 生成純音樂。
              </p>
            </div>
          `}

          ${renderFooterNav(true, true)}
        `;
      } else if (state.step === 5) {
        const stylePrompt = buildSunoStylePrompt();
        const fullPackage = buildFullDeliverableText();
        const exportJson = JSON.stringify(buildExportJson(), null, 2);

        panel.innerHTML = `
          <div class="panel-header">
            <div class="panel-title">5 輸出與 28 項音樂元素 JSON 打包</div>
            <div class="panel-subtitle">全部 28 項深度音樂元素已完成融合！您可直接複製 AI 音樂生成提示詞（Suno / Udio），或下載完整 JSON 元素檔。</div>
          </div>

          ${renderGlobalAppliedBanner()}
          ${renderOptionAiBadge([0, 1, 4, 5, 26, 27])}

          <div class="section-block info-card" style="border:1px solid rgba(255,109,51,0.45); background:linear-gradient(135deg, rgba(255,109,51,0.08) 0%, #161616 100%);">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
              <h4 style="margin:0; color:var(--accent);">🎯 本次已套用之全部音樂元素總覽（步驟 1～4 選項同步彙整）</h4>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn-secondary" style="padding:4px 10px; font-size:12px;" onclick="goStep(1)">✏️ 改歌名/關鍵詞</button>
                <button class="btn-secondary" style="padding:4px 10px; font-size:12px;" onclick="goStep(2)">🎹 改調性/情緒</button>
                <button class="btn-secondary" style="padding:4px 10px; font-size:12px;" onclick="goStep(3)">🎻 改人聲/配器</button>
              </div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:10px 18px; font-size:13.5px; line-height:1.6;">
              <div><span style="color:var(--text-secondary);">音樂元素體系：</span><strong style="color:#fff;">${currentSystem().icon} ${escapeHtml(currentSystem().name)}（${escapeHtml(state.sourceLabel)}）</strong></div>
              <div><span style="color:var(--text-secondary);">${isLyricMode() ? '目標新歌名' : '目標新曲名稱'}：</span><strong style="color:#fff;">《${escapeHtml(state.songTitle)}》</strong></div>
              <div><span style="color:var(--text-secondary);">速度與拍號：</span><strong style="color:#fff;">${state.bpm} BPM ｜ ${escapeHtml(state.timeSignature)}</strong></div>
              <div><span style="color:var(--text-secondary);">調性與和聲進行：</span><strong style="color:var(--accent);">${escapeHtml(state.keyHarmony)}</strong></div>
              <div><span style="color:var(--text-secondary);">核心情緒氛圍：</span><strong style="color:#fff;">${escapeHtml(state.moods.join("、"))}</strong></div>
              <div><span style="color:var(--text-secondary);">${isLyricMode() ? '人聲聲線唱腔' : '核心主奏樂器'}：</span><strong style="color:#fff;">${escapeHtml(isLyricMode() ? state.vocalStyle : state.leadInstrument)}</strong></div>
              <div style="grid-column:1 / -1;"><span style="color:var(--text-secondary);">核心配器編制：</span><strong style="color:#fff;">${escapeHtml(state.instruments.join("、"))}</strong></div>
              <div style="grid-column:1 / -1;"><span style="color:var(--text-secondary);">曲式結構時間軸：</span><strong style="color:#fff;">${escapeHtml(state.formStructure.join(" → "))}</strong></div>
              ${articleSource.lastSummary ? `<div style="grid-column:1 / -1;"><span style="color:var(--text-secondary);">文章轉歌詞摘要：</span><strong style="color:var(--accent);">${escapeHtml(articleSource.lastSummary)}</strong></div>` : ''}
              <div style="grid-column:1 / -1; display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                <span style="color:var(--text-secondary);">主題靈感庫【${escapeHtml(state.themeCategory)}】（已選 ${state.selectedKeywords.length} 個）：</span>
                ${state.selectedKeywords.length
                  ? state.selectedKeywords.map(k => `<span class="pill-btn active" style="padding:3px 10px; font-size:12.5px; cursor:default;">✓ ${escapeHtml(k)}</span>`).join("")
                  : '<span style="color:#888;">（尚未勾選關鍵詞）</span>'}
              </div>
            </div>
          </div>

          <div class="two-col section-block">
            <div class="info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
                <h4 style="margin:0;">🎧 Style of Music 提示詞（28 項全元素濃縮標籤）</h4>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button class="btn-miro-blue" style="padding:5px 10px; font-size:12px;" id="btnTrans-stylePromptBox" onclick="translateOutputBox('stylePromptBox')">🌐 翻譯為英文</button>
                  <button class="btn-secondary" style="padding:5px 10px; font-size:12px;" onclick="restoreChineseOutputBox('stylePromptBox')">↩️ 恢復中文</button>
                  <button class="btn-secondary" style="padding:5px 10px; font-size:12px;" onclick="copyText('stylePromptBox')">📋 複製</button>
                </div>
              </div>
              <div class="code-box" id="stylePromptBox">${escapeHtml(stylePrompt)}</div>
            </div>

            <div class="info-card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <h4 style="margin:0;">🧬 新曲完整 JSON 音樂元素檔（Schema v3.0）</h4>
                <button class="btn-secondary" onclick="downloadJsonFile()">⬇️ 下載 .json</button>
              </div>
              <div class="code-box">${escapeHtml(exportJson)}</div>
            </div>
          </div>

          ${renderLyriaStudioCard()}

          ${renderSunoTransferCard()}

          <div class="section-block info-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <h4 style="margin:0;">${isLyricMode() ? '🎤 完整歌詞與結構指令（Custom Lyrics Box）' : '🎼 純音樂段落結構與動態指令（Instrumental Prompt）'}</h4>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn-miro-blue" style="padding:7px 12px; font-size:12.5px;" id="btnTrans-fullOutputBox" onclick="translateOutputBox('fullOutputBox')">🌐 Style of Music翻譯為英文</button>
                <button class="btn-secondary" style="padding:7px 12px; font-size:12.5px;" onclick="restoreChineseOutputBox('fullOutputBox')">↩️ 恢復中文</button>
                <button class="btn-primary" onclick="copyText('fullOutputBox')">📋 一鍵複製完整作品</button>
              </div>
            </div>
            <div class="code-box" id="fullOutputBox" style="max-height:320px;">${escapeHtml(fullPackage)}</div>
          </div>

          ${renderFooterNav(true, false)}
        `;
      }
    } catch (err) {
      document.getElementById("panelContent").innerHTML = `<div style="color:#ff6d33;padding:20px;">介面載入錯誤：${err.message}</div>`;
    }
  }

  function renderFooterNav(hasPrev, hasNext) {
    return `
      <div class="panel-footer">
        <div>
          ${hasPrev ? `<button class="btn-secondary" onclick="goStep(${state.step - 1})">← 上一步</button>` : '<span></span>'}
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn-secondary" onclick="openJsonModal()">🧬 檢視 JSON</button>
          ${hasNext ? `<button class="btn-primary" onclick="goStep(${state.step + 1})">下一步 →</button>` : `<button class="btn-primary" onclick="downloadJsonFile()">⬇️ 下載完整 JSON 元素檔</button>`}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 9B. LYRIA 3.5 AI MUSIC GENERATION STUDIO (GEMINI INTERACTIONS API / BYOK)
  // =========================================================================
  function saveLyriaModel(val) {
    lyriaStudio.model = val || "lyria-3-clip-preview";
    localStorage.setItem("gemini_lyria_model", lyriaStudio.model);
    showToast(`🎵 已切換 Lyria 3.5 模型為：${lyriaStudio.model}`);
  }

  function syncLyriaKeyStatus() {
    const box = document.getElementById("lyriaKeyBox");
    const labelText = document.getElementById("lyriaKeyStatusText");
    const hasKey = Boolean((uploadedAudio.geminiApiKey || "").trim());
    if (box) box.classList.toggle("has-key", hasKey);
    if (labelText) {
      labelText.textContent = hasKey
        ? "✅ 已讀取全域 Gemini API Key（BYOK 本機金鑰，可直接開始作曲）"
        : "⚠️ 尚未輸入 Gemini API Key：請先填入您的金鑰（以 AIza 開頭）再啟動 Lyria 3.5 作曲";
    }
  }

  function formatLyricsForLyria(rawLyrics) {
    const text = (rawLyrics || "").trim();
    if (!text) return "";

    const lines = text.split(/\r?\n/);
    let hasBracketTag = false;
    const normalizedLines = lines.map(line => {
      const trimmed = line.trim();
      if (/^\[.+\]$/.test(trimmed)) {
        hasBracketTag = true;
        const lower = trimmed.toLowerCase();
        if (lower.includes("pre-chorus") || lower.includes("prechorus") || trimmed.includes("導歌")) return "[Pre-Chorus]";
        if (lower.includes("intro") || trimmed.includes("前奏") || trimmed.includes("序奏")) return "[Intro]";
        if (lower.includes("outro") || lower.includes("coda") || trimmed.includes("尾奏") || trimmed.includes("尾聲")) return "[Outro]";
        if (lower.includes("interlude") || lower.includes("dance") || lower.includes("cadenza") || lower.includes("solo") || trimmed.includes("間奏") || trimmed.includes("舞蹈") || trimmed.includes("華彩")) return "[Interlude]";
        if (lower.includes("bridge") || lower.includes("development") || trimmed.includes("橋段") || trimmed.includes("發展")) return "[Bridge]";
        if (lower.includes("chorus") || lower.includes("aria") || lower.includes("recapitulation") || trimmed.includes("副歌") || trimmed.includes("詠嘆") || trimmed.includes("再現")) return "[Chorus]";
        if (lower.includes("verse") || lower.includes("recitativo") || lower.includes("rap") || trimmed.includes("主歌") || trimmed.includes("宣敘") || trimmed.includes("饒舌")) return "[Verse]";
        return trimmed;
      }
      return line;
    });

    if (hasBracketTag) {
      return normalizedLines.join("\n").trim();
    }

    // If raw seed lyrics have no structural brackets yet, label stanzas with [Verse] / [Chorus]
    const stanzas = text.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    if (stanzas.length >= 2) {
      return stanzas.map((stanza, idx) => `${idx === 0 ? "[Verse]" : "[Chorus]"}\n${stanza}`).join("\n\n");
    }
    return `[Verse]\n${text}`;
  }

  function buildLyriaInputPrompt() {
    const stylePrompt = buildSunoStylePrompt();
    const title = (state.songTitle || currentSystem().defaultTitle || "Untitled").trim();

    if (isLyricMode()) {
      const formattedLyrics = formatLyricsForLyria(state.generatedLyrics);
      return [
        `Title: ${title}`,
        `Style: ${stylePrompt}`,
        formattedLyrics ? `\nLyrics:\n${formattedLyrics}` : ""
      ].filter(Boolean).join("\n");
    }

    return [
      "Instrumental only, no vocals.",
      `Title: ${title}`,
      `Style: ${stylePrompt}`,
      state.sectionTimeline ? `Section Timeline: ${state.sectionTimeline}` : "",
      state.formStructure && state.formStructure.length ? `Form Structure: ${state.formStructure.join(" -> ")}` : ""
    ].filter(Boolean).join("\n");
  }

  function base64ToUint8Array(base64Str) {
    const clean = String(base64Str || "")
      .replace(/^data:[^;]+;base64,/i, "")
      .replace(/\s+/g, "");
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function extractAudioFromInteraction(data) {
    const byteChunks = [];
    let mimeType = "";
    const textParts = [];

    const pushAudioChunk = (b64, mt) => {
      if (!b64 || typeof b64 !== "string") return;
      if (!mimeType && mt) mimeType = mt;
      byteChunks.push(base64ToUint8Array(b64));
    };

    const inspectContentItem = (item) => {
      if (!item || typeof item !== "object") return;
      if (item.type === "audio") {
        if (typeof item.data === "string" && item.data) {
          pushAudioChunk(item.data, item.mime_type || item.mimeType);
        } else if (item.audio && typeof item.audio.data === "string") {
          pushAudioChunk(item.audio.data, item.audio.mime_type || item.audio.mimeType || item.mime_type);
        }
      } else if (item.audio && typeof item.audio.data === "string") {
        pushAudioChunk(item.audio.data, item.audio.mime_type || item.audio.mimeType);
      } else if (item.inline_data && typeof item.inline_data.data === "string" && /^audio\//i.test(item.inline_data.mime_type || "")) {
        pushAudioChunk(item.inline_data.data, item.inline_data.mime_type);
      } else if (item.inlineData && typeof item.inlineData.data === "string" && /^audio\//i.test(item.inlineData.mimeType || "")) {
        pushAudioChunk(item.inlineData.data, item.inlineData.mimeType);
      } else if (typeof item.data === "string" && /^audio\//i.test(item.mime_type || item.mimeType || "")) {
        pushAudioChunk(item.data, item.mime_type || item.mimeType);
      }

      if (item.type === "text" && typeof item.text === "string" && item.text.trim()) {
        textParts.push(item.text.trim());
      } else if (!item.type && typeof item.text === "string" && item.text.trim()) {
        textParts.push(item.text.trim());
      }
    };

    // 1. Direct convenience field: data.output_audio
    if (data && data.output_audio) {
      if (typeof data.output_audio === "string") {
        pushAudioChunk(data.output_audio, "audio/mpeg");
      } else if (typeof data.output_audio === "object" && data.output_audio.data) {
        pushAudioChunk(data.output_audio.data, data.output_audio.mime_type || data.output_audio.mimeType);
      }
    }

    // 2. Interactions REST outputs array: data.outputs
    if (byteChunks.length === 0 && Array.isArray(data?.outputs)) {
      data.outputs.forEach(inspectContentItem);
    } else if (Array.isArray(data?.outputs)) {
      data.outputs.forEach(item => {
        if (item && item.type === "text" && item.text) textParts.push(item.text.trim());
      });
    }

    // 3. Interactions steps array: data.steps[].content[]
    if (byteChunks.length === 0 && Array.isArray(data?.steps)) {
      data.steps.forEach(step => {
        if (step && Array.isArray(step.content)) {
          step.content.forEach(inspectContentItem);
        }
      });
    } else if (Array.isArray(data?.steps) && textParts.length === 0) {
      data.steps.forEach(step => {
        if (step && Array.isArray(step.content)) {
          step.content.forEach(c => {
            if (c && c.type === "text" && c.text) textParts.push(c.text.trim());
          });
        }
      });
    }

    // 4. Fallback: standard candidates[].content.parts[] if returned
    if (byteChunks.length === 0 && Array.isArray(data?.candidates)) {
      data.candidates.forEach(cand => {
        const parts = cand?.content?.parts;
        if (Array.isArray(parts)) parts.forEach(inspectContentItem);
      });
    }

    if (typeof data?.output_text === "string" && data.output_text.trim() && textParts.length === 0) {
      textParts.push(data.output_text.trim());
    }

    if (byteChunks.length === 0) {
      return { blob: null, mimeType: "", returnedText: textParts.join("\n") };
    }

    const finalMime = mimeType || "audio/mpeg";
    const blob = new Blob(byteChunks, { type: finalMime });
    return { blob, mimeType: finalMime, returnedText: textParts.join("\n") };
  }

  function stopLyriaTimer() {
    if (lyriaElapsedTimer) {
      clearInterval(lyriaElapsedTimer);
      lyriaElapsedTimer = null;
    }
  }

  async function generateLyriaMusic() {
    const apiKey = (uploadedAudio.geminiApiKey || "").trim();
    if (!apiKey) {
      lyriaStudio.statusType = "error";
      lyriaStudio.statusMessage = "⚠️ 請先輸入您的 Gemini API Key（AIza 開頭），再點擊「🎼 立即 AI 作曲生成音檔」。";
      renderPanel();
      const keyInput = document.getElementById("lyriaApiKeyInput");
      if (keyInput) keyInput.focus();
      showToast("⚠️ 請先輸入 Gemini API Key");
      return;
    }

    const selectedModel = lyriaStudio.model || "lyria-3-clip-preview";
    const inputPrompt = buildLyriaInputPrompt();

    lyriaStudio.isGenerating = true;
    lyriaStudio.statusType = "loading";
    lyriaStudio.elapsedSec = 0;
    lyriaStudio.lastPromptSent = inputPrompt;
    lyriaStudio.statusMessage = `正在透過 Lyria 3.5（${selectedModel}）進行 AI 作曲與音訊合成，請稍候...`;
    renderPanel();

    stopLyriaTimer();
    lyriaElapsedTimer = setInterval(() => {
      lyriaStudio.elapsedSec += 1;
      const el = document.getElementById("lyriaElapsedText");
      if (el) el.textContent = `（已進行 ${lyriaStudio.elapsedSec} 秒）`;
    }, 1000);

    try {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          model: selectedModel,
          input: inputPrompt,
          store: false
        })
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const rawMsg = errJson?.error?.message || errJson?.message || `HTTP ${response.status} ${response.statusText}`;
        let hint = "";
        if (response.status === 400 || response.status === 401 || response.status === 403) {
          hint = "（請確認 Gemini API Key 是否正確、未過期，且專案已啟用付費計費與 Lyria 預覽模型權限）";
        } else if (response.status === 429) {
          hint = "（額度不足或需啟用付費層級 Billing 才能呼叫 Lyria 3.5 音樂模型）";
        } else if (response.status === 404) {
          hint = `（模型 ${selectedModel} 目前無法存取，請確認 API Key 所屬區域與模型權限）`;
        }
        throw new Error(`${rawMsg}${hint}`);
      }

      const data = await response.json();
      const { blob, mimeType, returnedText } = extractAudioFromInteraction(data);

      if (!blob) {
        throw new Error(
          returnedText
            ? `API 已回應但未包含音訊資料（回應訊息：${returnedText.slice(0, 180)}）`
            : "API 回應中未找到 output_audio 或 outputs 音訊 Base64 資料。"
        );
      }

      if (lyriaStudio.audioUrl) {
        URL.revokeObjectURL(lyriaStudio.audioUrl);
      }
      lyriaStudio.audioUrl = URL.createObjectURL(blob);
      lyriaStudio.audioMimeType = mimeType;
      lyriaStudio.audioSizeBytes = blob.size;
      lyriaStudio.lastModelUsed = selectedModel;
      lyriaStudio.lastSongTitle = (state.songTitle || currentSystem().defaultTitle || "lyria-track").trim();
      lyriaStudio.returnedText = returnedText || "";
      lyriaStudio.isGenerating = false;
      lyriaStudio.statusType = "success";
      lyriaStudio.statusMessage = `✅ AI 作曲完成！使用模型：${selectedModel}（耗時 ${lyriaStudio.elapsedSec} 秒，音檔大小 ${(blob.size / 1024).toFixed(1)} KB）`;
      stopLyriaTimer();
      renderPanel();
      showToast("🎵 Lyria 3.5 AI 作曲生成完成！");
    } catch (err) {
      stopLyriaTimer();
      lyriaStudio.isGenerating = false;
      lyriaStudio.statusType = "error";
      lyriaStudio.statusMessage = `❌ AI 作曲失敗：${err.message || err}`;
      renderPanel();
      showToast("❌ Lyria 3.5 作曲發生錯誤");
    }
  }

  function downloadLyriaAudio() {
    if (!lyriaStudio.audioUrl) {
      showToast("⚠️ 尚未生成音檔，請先點擊「立即 AI 作曲生成音檔」");
      return;
    }
    const rawTitle = (state.songTitle || lyriaStudio.lastSongTitle || "lyria-track").trim();
    const safeTitle = rawTitle.replace(/[\\/:*?"<>|]+/g, "_").replace(/\s+/g, "_") || "lyria-track";
    const a = document.createElement("a");
    a.href = lyriaStudio.audioUrl;
    a.download = `${safeTitle}.mp3`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(`⬇️ 已開始下載「${safeTitle}.mp3」`);
  }

  function renderLyriaStudioCard() {
    const hasKey = Boolean((uploadedAudio.geminiApiKey || "").trim());
    const previewPrompt = buildLyriaInputPrompt();
    const statusClass = lyriaStudio.statusType === "loading"
      ? "is-loading"
      : (lyriaStudio.statusType === "success"
          ? "is-success"
          : (lyriaStudio.statusType === "error" ? "is-error" : ""));
    const defaultHint = isLyricMode()
      ? "點擊「🎼 立即 AI 作曲生成音檔」將自動整合上方風格提示詞與步驟 4 歌詞結構標籤（[Intro] / [Verse] / [Chorus]），直接由 Lyria 3.5 演唱生成音檔。"
      : "點擊「🎼 立即 AI 作曲生成音檔」將自動整合上方風格提示詞、純音樂指令（Instrumental only, no vocals）與段落時間軸，直接生成純演奏音檔。";

    return `
      <div class="section-block info-card lyria-studio-card" id="lyriaStudioCard">
        <div class="lyria-studio-header">
          <h4>🎵 Lyria 3.5 AI 作曲工作室（直接生成音檔）</h4>
          <span class="lyria-mode-badge">${isLyricMode() ? '🎤 含歌詞演唱作曲' : '🎼 純音樂演奏作曲'}</span>
        </div>

        <div class="lyria-key-box ${hasKey ? 'has-key' : ''}" id="lyriaKeyBox">
          <div class="lyria-key-label">
            <span id="lyriaKeyStatusText">${hasKey
              ? '✅ 已讀取全域 Gemini API Key（BYOK 本機金鑰，可直接開始作曲）'
              : '⚠️ 尚未輸入 Gemini API Key：請先填入您的金鑰（以 AIza 開頭）再啟動 Lyria 3.5 作曲'}</span>
            <a class="inline-link" onclick="openGuideModal('apikey')">🔑 如何取得 API Key？</a>
          </div>
          <div class="api-key-inline">
            <input type="password" id="lyriaApiKeyInput" class="text-input"
                   placeholder="輸入 Gemini API Key（AIza...，將自動同步至工作站全域金鑰）"
                   value="${escapeHtml(uploadedAudio.geminiApiKey)}"
                   oninput="saveApiKey(this.value); syncLyriaKeyStatus();" />
          </div>
        </div>

        <div class="lyria-controls-row">
          <div class="lyria-model-col">
            <div class="section-label subgenre-select-label" style="font-size:13px; margin-bottom:6px;">
              生成模型選擇（Google Gemini Interactions API）
            </div>
            <select id="lyriaModelSelect" class="select-input" style="margin-bottom:0;"
                    aria-label="Lyria 3.5 生成模型選擇"
                    onchange="saveLyriaModel(this.value)">
              <option value="lyria-3-clip-preview" ${lyriaStudio.model === 'lyria-3-clip-preview' ? 'selected' : ''}>lyria-3-clip-preview（30秒快速試聽）</option>
              <option value="lyria-3-pro-preview" ${lyriaStudio.model === 'lyria-3-pro-preview' ? 'selected' : ''}>lyria-3-pro-preview（完整曲式歌曲）</option>
            </select>
          </div>

          <button type="button" class="btn-miro-green lyria-compose-btn"
                  id="lyriaGenerateBtn"
                  onclick="generateLyriaMusic()"
                  ${lyriaStudio.isGenerating ? 'disabled' : ''}>
            ${lyriaStudio.isGenerating ? '⏳ AI 作曲合成中...' : '🎼 立即 AI 作曲生成音檔'}
          </button>

          <button type="button" class="btn-secondary" style="padding:10px 14px;"
                  onclick="lyriaStudio.showPromptPreview=!lyriaStudio.showPromptPreview; renderPanel();">
            ${lyriaStudio.showPromptPreview ? '🔼 隱藏送出提示詞' : '👁️ 預覽送出提示詞'}
          </button>
        </div>

        ${lyriaStudio.showPromptPreview ? `
          <div style="margin-bottom:12px;">
            <div class="section-label" style="font-size:12.5px; margin-bottom:6px;">實際送交 Lyria 3.5（v1beta/interactions）的整合 input 內容：</div>
            <div class="code-box" style="max-height:190px;">${escapeHtml(previewPrompt)}</div>
          </div>
        ` : ''}

        <div class="lyria-status-box ${statusClass}" id="lyriaStatusBox" role="status" aria-live="polite">
          ${lyriaStudio.isGenerating
            ? `<span>⏳ ${escapeHtml(lyriaStudio.statusMessage)}</span> <strong id="lyriaElapsedText">（已進行 ${lyriaStudio.elapsedSec} 秒）</strong>`
            : escapeHtml(lyriaStudio.statusMessage || defaultHint)}
        </div>

        ${lyriaStudio.audioUrl ? `
          <div class="lyria-player-wrap" id="lyriaPlayerWrap">
            <audio controls src="${lyriaStudio.audioUrl}" preload="metadata"></audio>
            <div class="lyria-player-footer">
              <div class="lyria-player-meta">
                🎵 曲目：<strong>《${escapeHtml(state.songTitle || lyriaStudio.lastSongTitle)}》</strong>
                ｜ 模型：<code>${escapeHtml(lyriaStudio.lastModelUsed || lyriaStudio.model)}</code>
                ｜ 格式：<code>${escapeHtml(lyriaStudio.audioMimeType)}</code>（${(lyriaStudio.audioSizeBytes / 1024).toFixed(1)} KB）
              </div>
              <button type="button" class="btn-miro-blue" onclick="downloadLyriaAudio()">
                ⬇️ 下載生成音檔（.mp3）
              </button>
            </div>
            ${lyriaStudio.returnedText ? `
              <details style="margin-top:10px; font-size:12.5px; color:var(--text-secondary);">
                <summary style="cursor:pointer; font-weight:700; color:var(--text-primary);">📝 查看 Lyria 3.5 回傳之詞曲／生成附註</summary>
                <div class="code-box" style="margin-top:8px; max-height:180px;">${escapeHtml(lyriaStudio.returnedText)}</div>
              </details>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // =========================================================================
  // 9C. SUNO CUSTOM DIRECT TRANSFER STUDIO (FIELDS + AUTO-FILL + WEBHOOK)
  // =========================================================================
  function getDefaultSunoExcludeStyles() {
    if (!isLyricMode()) {
      return "vocals, singing, spoken word, speech, narration, choir vocals";
    }
    const map = {
      mandopop: "heavy metal, screamo, harsh distortion, aggressive trap",
      kpop: "lo-fi muddiness, off-key vocals, slow acoustic folk",
      uspop: "harsh screaming, lo-fi static, muddy bass",
      classical: "electronic drums, 808 trap beat, autotune, distorted synth"
    };
    return map[state.systemId] || "off-key vocals, muddy mix, harsh clipping";
  }

  function buildDefaultSunoStyles(maxChars) {
    const raw = buildSunoStylePrompt();
    const translated = (typeof window.offlineTranslateMusicText === "function")
      ? window.offlineTranslateMusicText(raw)
      : raw;
    const cleaned = translated
      .replace(/\s*\|\s*/g, ", ")
      .replace(/,\s*,+/g, ", ")
      .replace(/\s{2,}/g, " ")
      .trim();

    if (cleaned.length <= maxChars) return cleaned;

    // Compact tag priority when targeting Suno 200-char limit
    const sys = currentSystem();
    const compactRaw = [
      sys.enName,
      `${state.bpm} BPM`,
      state.keyHarmony.split("（")[0],
      state.moods.slice(0, 2).join(", "),
      isLyricMode() ? state.vocalStyle.split("（")[0] : `Solo ${state.leadInstrument.split("（")[0]}`,
      state.instruments.slice(0, 3).join(", "),
      isLyricMode() ? "Vocal" : "Instrumental only, no vocals"
    ].filter(Boolean).join(", ");

    const compactEn = (typeof window.offlineTranslateMusicText === "function")
      ? window.offlineTranslateMusicText(compactRaw)
      : compactRaw;
    return compactEn.length <= maxChars ? compactEn : compactEn.slice(0, Math.max(0, maxChars - 1)).replace(/,\s*[^,]*$/, "").trim();
  }

  function getSunoFieldValues() {
    const maxStyles = sunoTransfer.styleMaxChars || 1000;
    const title = sunoTransfer.customTitle !== null
      ? sunoTransfer.customTitle
      : (state.songTitle || currentSystem().defaultTitle || "Untitled").trim().slice(0, 80);
    const styles = sunoTransfer.customStyles !== null
      ? sunoTransfer.customStyles
      : buildDefaultSunoStyles(maxStyles);
    const exclude = sunoTransfer.customExclude !== null
      ? sunoTransfer.customExclude
      : getDefaultSunoExcludeStyles();
    const lyrics = sunoTransfer.customLyrics !== null
      ? sunoTransfer.customLyrics
      : (isLyricMode()
          ? formatLyricsForLyria(state.generatedLyrics)
          : state.formStructure.map(s => `[${s}]`).join("\n\n"));

    return {
      instrumental: !isLyricMode(),
      title,
      styles,
      exclude,
      lyrics
    };
  }

  function resetSunoTransferFields() {
    sunoTransfer.customTitle = null;
    sunoTransfer.customStyles = null;
    sunoTransfer.customExclude = null;
    sunoTransfer.customLyrics = null;
    sunoTransfer.copiedFields = {};
    renderPanel();
    showToast("🔄 已將 Suno 欄位重新同步為步驟 1～4 最新設定");
  }

  function setSunoStyleLimit(limitNum) {
    sunoTransfer.styleMaxChars = limitNum;
    localStorage.setItem("suno_style_max_chars", String(limitNum));
    sunoTransfer.customStyles = null;
    renderPanel();
    showToast(`🎚️ 已切換 Suno Style 上限為 ${limitNum} 字並重新格式化`);
  }

  function updateSunoField(fieldKey, val) {
    if (fieldKey === "title") sunoTransfer.customTitle = val;
    if (fieldKey === "styles") sunoTransfer.customStyles = val;
    if (fieldKey === "exclude") sunoTransfer.customExclude = val;
    if (fieldKey === "lyrics") sunoTransfer.customLyrics = val;
    sunoTransfer.copiedFields[fieldKey] = false;

    const countEl = document.getElementById("sunoCount-" + fieldKey);
    const limits = { title: 80, styles: sunoTransfer.styleMaxChars || 1000, exclude: 200, lyrics: 3000 };
    if (countEl && limits[fieldKey]) {
      const len = val.length;
      countEl.textContent = `${len} / ${limits[fieldKey]}`;
      countEl.classList.toggle("over-limit", len > limits[fieldKey]);
    }
    const copyBtn = document.getElementById("sunoCopyBtn-" + fieldKey);
    const labels = { title: "📋 複製 Title", styles: "📋 複製 Styles", exclude: "📋 複製 Exclude", lyrics: "📋 複製 Lyrics" };
    if (copyBtn && labels[fieldKey]) copyBtn.textContent = labels[fieldKey];
    const box = document.getElementById("sunoBox-" + fieldKey);
    if (box) box.classList.remove("copied");
  }

  function copySunoField(fieldKey) {
    const vals = getSunoFieldValues();
    const value = vals[fieldKey] || "";
    navigator.clipboard.writeText(value).then(() => {
      sunoTransfer.copiedFields[fieldKey] = true;
      const copyBtn = document.getElementById("sunoCopyBtn-" + fieldKey);
      const doneLabels = { title: "✅ 已複製 Title", styles: "✅ 已複製 Styles", exclude: "✅ 已複製 Exclude", lyrics: "✅ 已複製 Lyrics" };
      if (copyBtn && doneLabels[fieldKey]) copyBtn.textContent = doneLabels[fieldKey];
      const box = document.getElementById("sunoBox-" + fieldKey);
      if (box) box.classList.add("copied");
      showToast(`📋 已複製 Suno「${fieldKey.toUpperCase()}」欄位內容！`);
    });
  }

  function copySunoPrimaryBeforeOpen() {
    const vals = getSunoFieldValues();
    navigator.clipboard.writeText(vals.styles).then(() => {
      sunoTransfer.copiedFields.styles = true;
      showToast("🚀 已複製 Styles 至剪貼簿，正在新分頁開啟 Suno Create！");
    }).catch(() => {});
  }

  async function polishSunoStylesWithAI() {
    const maxChars = sunoTransfer.styleMaxChars || 1000;
    const rawPrompt = buildSunoStylePrompt();
    const apiKey = (uploadedAudio.geminiApiKey || "").trim();

    if (!apiKey) {
      sunoTransfer.customStyles = buildDefaultSunoStyles(maxChars);
      renderPanel();
      showToast("🌐 已使用內建音樂詞庫轉換為 Suno 英文標籤（填入 Gemini API Key 可享 AI 精煉）");
      return;
    }

    sunoTransfer.isPolishingStyles = true;
    renderPanel();

    try {
      const selectedModel = uploadedAudio.geminiModel || "gemini-3-flash-preview";
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const prompt = `Convert the following music production parameters into a single comma-separated English "Style of Music" tag string specifically optimized for Suno Custom Mode. Strict maximum length: ${maxChars} characters. Include genre, tempo BPM, key, mood, ${isLyricMode() ? "vocal timbre & style" : "strictly Instrumental only, no vocals, lead instrument"}, core instruments, and production acoustics. Output ONLY the clean comma-separated English tags with no quotes or markdown:\n\n${rawPrompt}`;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.25 }
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const refined = (data.candidates?.[0]?.content?.parts?.[0]?.text || "").replace(/^["'`]+|["'`]+$/g, "").trim();
      if (!refined) throw new Error("Empty response");
      sunoTransfer.customStyles = refined.slice(0, maxChars);
      sunoTransfer.isPolishingStyles = false;
      renderPanel();
      showToast(`✨ 已由 ${selectedModel} 精煉為 Suno 英文曲風標籤（${sunoTransfer.customStyles.length} 字）！`);
    } catch (err) {
      sunoTransfer.customStyles = buildDefaultSunoStyles(maxChars);
      sunoTransfer.isPolishingStyles = false;
      renderPanel();
      showToast("⚠️ AI 精煉忙碌，已自動改用離線音樂詞庫轉換");
    }
  }

  function buildSunoBundlePlainText() {
    const v = getSunoFieldValues();
    return [
      "=== SUNO CUSTOM MODE TRANSFER PACK ===",
      `Mode / Instrumental Toggle: ${v.instrumental ? "ON (Instrumental 純音樂)" : "OFF (Vocal 含歌詞)"}`,
      "",
      "[1. Title]",
      v.title,
      "",
      "[2. Styles / Style of Music]",
      v.styles,
      "",
      "[3. Exclude Styles]",
      v.exclude,
      "",
      v.instrumental ? "[4. Structure Notes (Instrumental)]" : "[4. Lyrics]",
      v.lyrics
    ].join("\n");
  }

  function copySunoBundleText() {
    navigator.clipboard.writeText(buildSunoBundlePlainText()).then(() => {
      showToast("📦 已複製 Suno Custom 全欄位對照包！");
    });
  }

  function downloadSunoTextPack() {
    const v = getSunoFieldValues();
    const safeTitle = (v.title || "suno-track").replace(/[\\/:*?"<>|]+/g, "_").replace(/\s+/g, "_");
    const blob = new Blob([buildSunoBundlePlainText()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeTitle}-suno-custom.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`⬇️ 已下載「${safeTitle}-suno-custom.txt」`);
  }

  function copySunoAutofillScript() {
    const v = getSunoFieldValues();
    const payloadJson = JSON.stringify({
      title: v.title,
      styles: v.styles,
      exclude: v.exclude,
      lyrics: v.instrumental ? "" : v.lyrics,
      instrumental: v.instrumental
    });

    const script = `(function(){const d=${payloadJson};const setVal=(el,val)=>{if(!el)return false;const proto=el.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;const setter=Object.getOwnPropertyDescriptor(proto,"value")?.set;if(setter)setter.call(el,val);else el.value=val;el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));return true;};const matchField=(list,rx)=>list.find(el=>rx.test((el.placeholder||"")+" "+(el.getAttribute("aria-label")||"")+" "+(el.name||"")));const areas=[...document.querySelectorAll("textarea")];const inputs=[...document.querySelectorAll("input[type='text'],input:not([type])")];const lyricsEl=matchField(areas,/lyric|write some lyrics|歌詞/i)||areas[0];const styleEl=matchField([...areas,...inputs],/style|genre|風格/i)||(areas.length>1?areas[1]:null);const excludeEl=matchField([...inputs,...areas],/exclude|negative|排除/i);const titleEl=matchField(inputs,/title|song title|標題/i)||inputs[0];const filled=[];if(!d.instrumental&&d.lyrics&&setVal(lyricsEl,d.lyrics))filled.push("Lyrics");if(d.styles&&setVal(styleEl,d.styles))filled.push("Styles");if(d.exclude&&setVal(excludeEl,d.exclude))filled.push("Exclude");if(d.title&&setVal(titleEl,d.title))filled.push("Title");console.log("[Suno Autofill] Filled:",filled.join(", "));})();`;

    navigator.clipboard.writeText(script).then(() => {
      showToast("⚡ 已複製 Suno 一鍵自動填表腳本！到 suno.com/create Custom 模式按 F12 → Console 貼上執行即可自動填滿 4 欄");
    });
  }

  function saveSunoWebhookConfig(key, val) {
    if (key === "url") {
      sunoTransfer.webhookUrl = val;
      localStorage.setItem("suno_webhook_url", val);
    } else if (key === "token") {
      sunoTransfer.webhookToken = val;
      localStorage.setItem("suno_webhook_token", val);
    } else if (key === "model") {
      sunoTransfer.webhookModel = val;
      localStorage.setItem("suno_webhook_model", val);
    }
  }

  async function sendToCustomSunoEndpoint() {
    const endpoint = (sunoTransfer.webhookUrl || "").trim();
    if (!endpoint || !/^https?:\/\//i.test(endpoint)) {
      sunoTransfer.webhookStatusType = "err";
      sunoTransfer.webhookStatusMsg = "⚠️ 請先輸入合法的自訂 Suno API 或 Webhook 網址（需以 http:// 或 https:// 開頭）。";
      renderPanel();
      showToast("⚠️ 請輸入有效的端點網址");
      return;
    }

    const v = getSunoFieldValues();
    const payload = {
      custom_mode: true,
      make_instrumental: v.instrumental,
      title: v.title,
      tags: v.styles,
      style: v.styles,
      negative_tags: v.exclude,
      exclude_styles: v.exclude,
      prompt: v.instrumental ? v.styles : v.lyrics,
      lyrics: v.instrumental ? "" : v.lyrics,
      mv: sunoTransfer.webhookModel || "v4.5",
      metadata: {
        bpm: state.bpm,
        timeSignature: state.timeSignature,
        keyAndHarmony: state.keyHarmony,
        genreSystem: currentSystem().enName,
        formStructure: state.formStructure
      }
    };

    sunoTransfer.isSendingWebhook = true;
    sunoTransfer.webhookStatusType = "idle";
    sunoTransfer.webhookStatusMsg = `⏳ 正在傳送 Suno Custom 欄位資料至 ${endpoint}...`;
    renderPanel();

    try {
      const headers = { "Content-Type": "application/json" };
      const token = (sunoTransfer.webhookToken || "").trim();
      if (token) {
        headers["Authorization"] = /^bearer\s+/i.test(token) ? token : `Bearer ${token}`;
      }
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      });
      const text = await res.text().catch(() => "");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}${text ? ` — ${text.slice(0, 180)}` : ""}`);
      }
      sunoTransfer.isSendingWebhook = false;
      sunoTransfer.webhookStatusType = "ok";
      sunoTransfer.webhookStatusMsg = `✅ 已成功傳送至自訂 Suno 端點（HTTP ${res.status}）${text ? `｜回應：${text.slice(0, 220)}` : ""}`;
      renderPanel();
      showToast("📡 已成功傳送 Suno 欄位至自訂端點！");
    } catch (err) {
      sunoTransfer.isSendingWebhook = false;
      sunoTransfer.webhookStatusType = "err";
      sunoTransfer.webhookStatusMsg = `❌ 傳送失敗：${err.message || err}（請確認端點已啟用 CORS 並允許瀏覽器跨網域 POST）`;
      renderPanel();
      showToast("❌ 自訂端點傳送失敗");
    }
  }

  function renderSunoTransferCard() {
    const v = getSunoFieldValues();
    const maxStyles = sunoTransfer.styleMaxChars || 1000;
    const copied = sunoTransfer.copiedFields || {};

    return `
      <div class="section-block info-card suno-transfer-card" id="sunoTransferCard">
        <div class="suno-transfer-header">
          <h4>🚀 Suno Custom 直傳工作台（對應 Suno 欄位一鍵傳輸）</h4>
          <span class="suno-mode-pill">${v.instrumental ? '🎹 Suno Instrumental：開啟（純音樂）' : '🎤 Suno Instrumental：關閉（含歌詞）'}</span>
        </div>

        <div class="suno-toolbar-row">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:12.5px; font-weight:700; color:var(--text-secondary);">Suno Style 字數上限：</span>
            <button type="button" class="pill-btn ${maxStyles === 1000 ? 'active' : ''}" style="padding:4px 11px; font-size:12px;" onclick="setSunoStyleLimit(1000)">
              v4.5 / v5（1000 字）
            </button>
            <button type="button" class="pill-btn ${maxStyles === 200 ? 'active' : ''}" style="padding:4px 11px; font-size:12px;" onclick="setSunoStyleLimit(200)">
              v3.5 / v4 精簡（200 字）
            </button>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn-miro-blue" style="padding:5px 11px; font-size:12px;" onclick="polishSunoStylesWithAI()" ${sunoTransfer.isPolishingStyles ? 'disabled' : ''}>
              ${sunoTransfer.isPolishingStyles ? '⏳ 精煉中...' : '🌐 AI 精煉英文標籤'}
            </button>
            <button type="button" class="btn-secondary" style="padding:5px 11px; font-size:12px;" onclick="resetSunoTransferFields()">
              🔄 同步最新設定
            </button>
          </div>
        </div>

        <div class="suno-field-grid">
          <!-- Field 1: Title -->
          <div class="suno-field-box ${copied.title ? 'copied' : ''}" id="sunoBox-title">
            <div class="suno-field-head">
              <span class="suno-field-title">1. Title（歌曲標題） <span class="suno-char-count ${v.title.length > 80 ? 'over-limit' : ''}" id="sunoCount-title">${v.title.length} / 80</span></span>
              <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:12px;" id="sunoCopyBtn-title" onclick="copySunoField('title')">${copied.title ? '✅ 已複製 Title' : '📋 複製 Title'}</button>
            </div>
            <input type="text" id="sunoFieldTitle" class="text-input" value="${escapeHtml(v.title)}"
                   placeholder="Suno 歌曲標題（Song Title）"
                   oninput="updateSunoField('title', this.value)" />
          </div>

          <!-- Field 2: Exclude Styles -->
          <div class="suno-field-box ${copied.exclude ? 'copied' : ''}" id="sunoBox-exclude">
            <div class="suno-field-head">
              <span class="suno-field-title">2. Exclude Styles（排除風格） <span class="suno-char-count ${v.exclude.length > 200 ? 'over-limit' : ''}" id="sunoCount-exclude">${v.exclude.length} / 200</span></span>
              <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:12px;" id="sunoCopyBtn-exclude" onclick="copySunoField('exclude')">${copied.exclude ? '✅ 已複製 Exclude' : '📋 複製 Exclude'}</button>
            </div>
            <input type="text" id="sunoFieldExclude" class="text-input" value="${escapeHtml(v.exclude)}"
                   placeholder="例如：vocals, heavy metal, harsh distortion"
                   oninput="updateSunoField('exclude', this.value)" />
          </div>

          <!-- Field 3: Styles / Style of Music -->
          <div class="suno-field-box full-span ${copied.styles ? 'copied' : ''}" id="sunoBox-styles">
            <div class="suno-field-head">
              <span class="suno-field-title">3. Styles / Style of Music（曲風提示詞） <span class="suno-char-count ${v.styles.length > maxStyles ? 'over-limit' : ''}" id="sunoCount-styles">${v.styles.length} / ${maxStyles}</span></span>
              <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:12px;" id="sunoCopyBtn-styles" onclick="copySunoField('styles')">${copied.styles ? '✅ 已複製 Styles' : '📋 複製 Styles'}</button>
            </div>
            <textarea id="sunoFieldStyles" class="textarea-input" rows="3" style="min-height:84px; font-family:var(--font-mono);"
                      placeholder="Suno Custom Mode Styles 欄位（英文逗號分隔標籤效果最佳）"
                      oninput="updateSunoField('styles', this.value)">${escapeHtml(v.styles)}</textarea>
          </div>

          <!-- Field 4: Lyrics -->
          <div class="suno-field-box full-span ${copied.lyrics ? 'copied' : ''}" id="sunoBox-lyrics">
            <div class="suno-field-head">
              <span class="suno-field-title">${v.instrumental ? '4. Instrumental 結構標記（純音樂模式請開啟 Suno Instrumental 開關）' : '4. Lyrics（歌詞與 [Intro] / [Verse] / [Chorus] 標籤）'} <span class="suno-char-count ${v.lyrics.length > 3000 ? 'over-limit' : ''}" id="sunoCount-lyrics">${v.lyrics.length} / 3000</span></span>
              <button type="button" class="btn-secondary" style="padding:4px 10px; font-size:12px;" id="sunoCopyBtn-lyrics" onclick="copySunoField('lyrics')">${copied.lyrics ? '✅ 已複製 Lyrics' : '📋 複製 Lyrics'}</button>
            </div>
            <textarea id="sunoFieldLyrics" class="textarea-input" rows="5" style="min-height:138px;"
                      placeholder="Suno Custom Mode Lyrics 欄位（保留 [Intro]、[Verse]、[Chorus] 等結構標籤）"
                      oninput="updateSunoField('lyrics', this.value)">${escapeHtml(v.lyrics)}</textarea>
          </div>
        </div>

        <div class="suno-action-bar">
          <a href="https://suno.com/create" target="_blank" rel="noopener noreferrer"
             class="btn-primary suno-launch-btn" onclick="copySunoPrimaryBeforeOpen()">
            🚀 複製 Styles 並前往 Suno Create
          </a>
          <button type="button" class="btn-miro-blue" onclick="copySunoAutofillScript()" title="複製後至 suno.com/create Custom 模式按 F12 開啟 Console 貼上，自動填入 4 欄">
            ⚡ 複製 Suno 一鍵自動填表腳本
          </button>
          <button type="button" class="btn-secondary" onclick="copySunoBundleText()">
            📦 複製 Suno 全欄位對照包
          </button>
          <button type="button" class="btn-secondary" onclick="downloadSunoTextPack()">
            ⬇️ 下載 Suno .txt
          </button>
        </div>

        <details class="suno-webhook-details">
          <summary>🔗 進階直傳：自訂 Suno API Relay / Webhook 端點（n8n / Make / 自建 suno-api）</summary>
          <div style="font-size:12px; color:var(--text-secondary); margin-top:6px;">
            若您有自建 Suno API 代理伺服器或自動化 Webhook，填入端點後即可一鍵以 JSON POST 直接傳送 <code>title</code>、<code>tags</code>、<code>negative_tags</code>、<code>prompt</code> 與 <code>make_instrumental</code>（設定僅存於本機 <code>localStorage</code>）。
          </div>
          <div class="suno-webhook-grid">
            <div>
              <div class="section-label" style="font-size:12px; margin-bottom:4px;">POST 端點網址（Webhook / Suno API URL）</div>
              <input type="text" class="text-input" style="margin-bottom:0;"
                     placeholder="https://your-suno-relay.example.com/api/custom_generate"
                     value="${escapeHtml(sunoTransfer.webhookUrl)}"
                     oninput="saveSunoWebhookConfig('url', this.value)" />
            </div>
            <div>
              <div class="section-label" style="font-size:12px; margin-bottom:4px;">Authorization Bearer Token（選填）</div>
              <input type="password" class="text-input" style="margin-bottom:0;"
                     placeholder="選填 API Key / Bearer Token"
                     value="${escapeHtml(sunoTransfer.webhookToken)}"
                     oninput="saveSunoWebhookConfig('token', this.value)" />
            </div>
          </div>
          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-top:10px;">
            <select class="select-input" style="width:auto; min-width:170px; margin-bottom:0;"
                    aria-label="Suno API 模型版本"
                    onchange="saveSunoWebhookConfig('model', this.value)">
              <option value="v5" ${sunoTransfer.webhookModel === 'v5' ? 'selected' : ''}>Suno v5</option>
              <option value="v4.5" ${sunoTransfer.webhookModel === 'v4.5' ? 'selected' : ''}>Suno v4.5</option>
              <option value="v4" ${sunoTransfer.webhookModel === 'v4' ? 'selected' : ''}>Suno v4</option>
              <option value="chirp-v3-5" ${sunoTransfer.webhookModel === 'chirp-v3-5' ? 'selected' : ''}>Suno v3.5 (chirp-v3-5)</option>
            </select>
            <button type="button" class="btn-miro-green lyria-compose-btn" style="padding:8px 16px; font-size:13.5px;"
                    onclick="sendToCustomSunoEndpoint()" ${sunoTransfer.isSendingWebhook ? 'disabled' : ''}>
              ${sunoTransfer.isSendingWebhook ? '⏳ 傳送中...' : '📡 直接 POST 傳送至自訂 Suno 端點'}
            </button>
          </div>
          ${sunoTransfer.webhookStatusMsg ? `
            <div class="suno-webhook-status ${sunoTransfer.webhookStatusType === 'ok' ? 'ok' : (sunoTransfer.webhookStatusType === 'err' ? 'err' : '')}">
              ${escapeHtml(sunoTransfer.webhookStatusMsg)}
            </div>
          ` : ''}
        </details>
      </div>
    `;
  }

  // =========================================================================
  // 10. STATE HELPERS & PROMPT / JSON BUILDERS
  // =========================================================================
  function toggleKeyword(word) {
    const idx = state.selectedKeywords.indexOf(word);
    if (idx >= 0) state.selectedKeywords.splice(idx, 1);
    else state.selectedKeywords.push(word);
    if (isLyricMode() && !state.lyricsManuallyEdited && !uploadedAudio.lastAppliedReport) {
      generateStyleMatchedLyrics(false);
    }
    renderPanel();
    drawWaveformCanvas();
  }

  function selectThemeCategory(cat) {
    state.themeCategory = cat;
    const words = (currentSystem().themeCategories && currentSystem().themeCategories[cat]) || [];
    state.themeDropdownWord = words[0] || "";
    renderPanel();
    drawWaveformCanvas();
  }

  function addThemeKeywordFromDropdown(word) {
    if (!word) return;
    state.themeDropdownWord = word;
    if (!state.selectedKeywords.includes(word)) {
      state.selectedKeywords.push(word);
      if (isLyricMode() && !state.lyricsManuallyEdited && !uploadedAudio.lastAppliedReport) {
        generateStyleMatchedLyrics(false);
      }
      renderPanel();
      drawWaveformCanvas();
      showToast(`✅ 已加入次選項「${word}」`);
    } else {
      renderPanel();
      drawWaveformCanvas();
      showToast(`✓ 「${word}」已在已選關鍵詞中（點擊下方標籤可移除）`);
    }
  }

  function addCurrentDropdownThemeKeyword() {
    const sel = document.getElementById("themeKeywordSelect");
    const word = sel ? sel.value : state.themeDropdownWord;
    if (word) addThemeKeywordFromDropdown(word);
  }

  function setTimeSignatureFromDropdown(tsVal) {
    if (!tsVal) return;
    state.timeSignature = tsVal;
    updateSummaryBox();
    showToast(`已更新拍號與基礎律動：${tsVal}`);
  }

  function addMoodFromDropdown(moodVal) {
    if (!moodVal) return;
    state.moodDropdownVal = moodVal;
    if (!state.moods.includes(moodVal)) {
      state.moods.push(moodVal);
      renderPanel();
      updateSummaryBox();
      showToast(`✅ 已加入情緒氛圍「${moodVal}」`);
    } else {
      renderPanel();
      showToast(`✓ 「${moodVal}」已在已選情緒中（點擊下方標籤可移除）`);
    }
  }

  function addCurrentDropdownMood() {
    const sel = document.getElementById("moodSelectDropdown");
    const moodVal = sel ? sel.value : state.moodDropdownVal;
    if (moodVal) addMoodFromDropdown(moodVal);
  }

  function toggleArrayItem(key, item) {
    const arr = state[key];
    const idx = arr.indexOf(item);
    if (idx >= 0) arr.splice(idx, 1);
    else arr.push(item);
    renderPanel();
  }

  const COMMON_FORM_PARTS = [
    "前奏 Intro（氛圍開場）",
    "主歌 A1（低音敘事）",
    "主歌 A2（情緒累積）",
    "導歌 Pre-Chorus（情緒懸吊）",
    "副歌 B1（核心記憶點）",
    "間奏 Interlude（器樂對話）",
    "副歌 B2（全編制張力）",
    "舞蹈間奏 Dance Break（重擊變拍）",
    "橋段 Bridge（戲劇轉折）",
    "華彩樂段 Cadenza（獨奏炫技）",
    "升調終極副歌 Final Chorus",
    "尾奏 Outro（漸弱收束）"
  ];

  function toggleFormPartActive(index) {
    state.formOrderModified = true;
    if (index < 0 || index >= state.formStructure.length) return;
    if (state.formStructure.length <= 1) {
      showToast("⚠️ 曲式時間軸至少需保留 1 個段落");
      return;
    }
    const [removed] = state.formStructure.splice(index, 1);
    if (removed && !state.disabledFormParts.includes(removed)) {
      state.disabledFormParts.push(removed);
    }
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
  }

  function restoreDisabledFormPart(disabledIdx) {
    state.formOrderModified = true;
    if (disabledIdx < 0 || disabledIdx >= state.disabledFormParts.length) return;
    const [restored] = state.disabledFormParts.splice(disabledIdx, 1);
    if (restored) state.formStructure.push(restored);
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
  }

  function moveFormPart(index, delta) {
    state.formOrderModified = true;
    const target = index + delta;
    if (index < 0 || index >= state.formStructure.length || target < 0 || target >= state.formStructure.length) return;
    const temp = state.formStructure[index];
    state.formStructure[index] = state.formStructure[target];
    state.formStructure[target] = temp;
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
  }

  function addPresetFormPart(partLabel) {
    state.formOrderModified = true;
    const disIdx = state.disabledFormParts.indexOf(partLabel);
    if (disIdx >= 0) state.disabledFormParts.splice(disIdx, 1);
    state.formStructure.push(partLabel);
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
    showToast(`✅ 已加入段落「${partLabel}」`);
  }

  function addCustomFormPart() {
    state.formOrderModified = true;
    const input = document.getElementById("customFormPartInput");
    if (!input) return;
    const val = input.value.trim();
    if (!val) {
      showToast("⚠️ 請先輸入自訂段落名稱");
      return;
    }
    state.formStructure.push(val);
    input.value = "";
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
    showToast(`✅ 已新增自訂段落「${val}」`);
  }

  function resetFormStructureToPreset() {
    state.formOrderModified = true;
    const sys = currentSystem();
    const preset = sys.presets.find(p => p.id === state.presetId) || sys.presets[0];
    state.formStructure = [...preset.formStructure];
    state.disabledFormParts = [];
    if (uploadedAudio.lastAppliedReport) rebuildAppliedReport();
    renderPanel();
    showToast(`↺ 已還原「${sys.name}」預設曲式結構`);
  }

  function buildSunoStylePrompt() {
    const sys = currentSystem();
    const modeTag = isLyricMode() ? "Vocal Track" : "Instrumental Only, No Vocals";
    if (!isAdvMode()) {
      return [
        sys.enName,
        `${state.bpm} BPM`,
        state.timeSignature.split("（")[0],
        state.keyHarmony,
        state.harmonyTags.length ? `Harmony: ${state.harmonyTags.join(", ")}` : "",
        state.moods.join(", "),
        isLyricMode() ? state.vocalStyle : `Lead: ${state.leadInstrument}`,
        `Instruments: ${state.instruments.join(", ")}`,
        modeTag
      ].filter(Boolean).join(" | ");
    }
    return [
      sys.enName,
      state.eraAesthetics,
      `${state.bpm} BPM`,
      state.timeSignature.split("（")[0],
      `Groove: ${state.groovePocket}`,
      state.keyHarmony,
      `Chords: ${state.chordProgression}`,
      `Melody: ${state.melodyContour}`,
      state.moods.join(", "),
      isLyricMode()
        ? `${state.vocalStyle}, ${state.vocalTechniques}, ${state.backingVocals}`
        : `Lead Solo: ${state.leadInstrument}, ${state.playingArticulation}, Counter-Melody: ${state.counterMelody}`,
      `Instruments: ${state.instruments.join(", ")}, ${state.bassAndPercussion}`,
      `Production: ${state.mixingStyle}, Reverb ${state.reverbLevel}%, ${state.stereoImaging}, ${state.dynamicContrast}`,
      modeTag
    ].filter(Boolean).join(" | ");
  }

  function buildFullDeliverableText() {
    if (!isLyricMode()) {
      if (!isAdvMode()) {
        return `[Instrumental Blueprint for "${state.songTitle}"]\n` +
          `Theme & Keywords: [${state.themeCategory}] ${state.selectedKeywords.join(", ")}\n` +
          `Style: ${buildSunoStylePrompt()}\n` +
          `----------------------------------------\n` +
          state.formStructure.map((s, i) => `[Section ${i + 1}: ${s}]\n(Instruments: ${state.instruments.join(", ")})`).join("\n\n");
      }
      return `[Instrumental Master Blueprint for "${state.songTitle}"]\n` +
        `Theme & Keywords: [${state.themeCategory}] ${state.selectedKeywords.join(", ")}\n` +
        `Style: ${buildSunoStylePrompt()}\n` +
        `Timeline: ${state.sectionTimeline}\n` +
        `Motif & Hook: ${state.hookAndMotif}\n` +
        `Climax Design: ${state.climaxDesign}\n` +
        `----------------------------------------\n` +
        state.formStructure.map((s, i) => `[Section ${i + 1}: ${s}]\n(Lead: ${state.leadInstrument} | Counter: ${state.counterMelody} | Density: ${state.arrangementDensity})`).join("\n\n");
    }
    if (!isAdvMode()) {
      return `《${state.songTitle}》\n` +
        `主題分類與靈感關鍵詞：【${state.themeCategory}】${state.selectedKeywords.join("、")}\n` +
        `Style Tags: ${buildSunoStylePrompt()}\n` +
        `----------------------------------------\n` +
        state.generatedLyrics;
    }
    return `《${state.songTitle}》\n` +
      `主題分類與靈感關鍵詞：【${state.themeCategory}】${state.selectedKeywords.join("、")}\n` +
      `Style Tags: ${buildSunoStylePrompt()}\n` +
      `Motif & Climax: ${state.hookAndMotif} ｜ ${state.climaxDesign}\n` +
      `----------------------------------------\n` +
      state.generatedLyrics;
  }

  function buildExportJson() {
    return {
      schemaVersion: "3.0-FullSpectrum-MusicElements",
      songTitle: state.songTitle,
      sourceReference: state.sourceLabel,
      eraAndAesthetics: state.eraAesthetics,
      mode: state.mode,
      genreSystem: {
        id: state.systemId,
        name: currentSystem().name,
        presetId: state.presetId
      },
      musicTheory: {
        bpm: state.bpm,
        timeSignature: state.timeSignature,
        groovePocket: state.groovePocket,
        keyAndHarmony: state.keyHarmony,
        chordProgression: state.chordProgression,
        harmonyFeatures: state.harmonyTags,
        melodyContour: state.melodyContour,
        moods: state.moods,
        emotionalArc: state.emotionalArc
      },
      orchestrationAndVocals: {
        isInstrumental: !isLyricMode(),
        vocalStyle: isLyricMode() ? state.vocalStyle : null,
        vocalRange: isLyricMode() ? state.vocalRange : null,
        chestResonancePercent: isLyricMode() ? state.chestRatio : null,
        vocalTechniques: isLyricMode() ? state.vocalTechniques : null,
        vocalDiction: isLyricMode() ? state.vocalDiction : null,
        backingVocals: isLyricMode() ? state.backingVocals : null,
        leadInstrument: state.leadInstrument,
        playingArticulation: state.playingArticulation,
        counterMelody: state.counterMelody,
        instruments: state.instruments,
        bassAndPercussion: state.bassAndPercussion,
        arrangementDensity: state.arrangementDensity,
        mixingAcoustics: state.mixingStyle,
        reverbDepthPercent: state.reverbLevel,
        stereoImaging: state.stereoImaging,
        dynamicContrast: state.dynamicContrast
      },
      structureAndLyrics: {
        themeCategory: state.themeCategory,
        keywords: state.selectedKeywords,
        formStructure: state.formStructure,
        sectionTimeline: state.sectionTimeline,
        hookAndMotif: state.hookAndMotif,
        climaxDesign: state.climaxDesign,
        lyricPattern: state.lyricPattern,
        rhymeAndProsody: state.rhymeAndProsody,
        lyrics: isLyricMode() ? state.generatedLyrics : ""
      }
    };
  }

  // =========================================================================
  // 11. JSON MODAL IMPORT / EXPORT HANDLERS
  // =========================================================================
  function openJsonModal() {
    document.getElementById("jsonEditorArea").value = JSON.stringify(buildExportJson(), null, 2);
    document.getElementById("jsonModal").classList.add("open");
  }

  function closeJsonModal() {
    document.getElementById("jsonModal").classList.remove("open");
  }

  function applyJsonFromEditor() {
    try {
      const parsed = JSON.parse(document.getElementById("jsonEditorArea").value);
      if (parsed.songTitle) state.songTitle = parsed.songTitle;
      if (parsed.suggestedNewTitle) state.songTitle = parsed.suggestedNewTitle;
      if (parsed.sourceReference) state.sourceLabel = parsed.sourceReference;
      if (parsed.sourceSongDescription) state.sourceLabel = parsed.sourceSongDescription;
      if (parsed.eraAndAesthetics) state.eraAesthetics = parsed.eraAndAesthetics;
      if (parsed.genreSystem && GENRE_SYSTEMS[parsed.genreSystem.id]) {
        state.systemId = parsed.genreSystem.id;
      }
      if (parsed.musicTheory) {
        const mt = parsed.musicTheory;
        if (mt.bpm) state.bpm = Number(mt.bpm);
        if (mt.timeSignature) state.timeSignature = mt.timeSignature;
        if (mt.groovePocket) state.groovePocket = mt.groovePocket;
        if (mt.keyAndHarmony) state.keyHarmony = mt.keyAndHarmony;
        if (mt.chordProgression) state.chordProgression = mt.chordProgression;
        if (Array.isArray(mt.harmonyFeatures)) state.harmonyTags = mt.harmonyFeatures;
        if (mt.melodyContour) state.melodyContour = mt.melodyContour;
        if (Array.isArray(mt.moods)) state.moods = mt.moods;
        if (mt.emotionalArc) state.emotionalArc = mt.emotionalArc;
      }
      if (parsed.orchestrationAndVocals) {
        const ov = parsed.orchestrationAndVocals;
        if (ov.vocalStyle) state.vocalStyle = ov.vocalStyle;
        if (ov.vocalRange) state.vocalRange = ov.vocalRange;
        if (typeof ov.chestResonancePercent === "number") state.chestRatio = ov.chestResonancePercent;
        if (ov.vocalTechniques) state.vocalTechniques = ov.vocalTechniques;
        if (ov.vocalDiction) state.vocalDiction = ov.vocalDiction;
        if (ov.backingVocals) state.backingVocals = ov.backingVocals;
        if (ov.leadInstrument) state.leadInstrument = ov.leadInstrument;
        if (ov.playingArticulation) state.playingArticulation = ov.playingArticulation;
        if (ov.counterMelody) state.counterMelody = ov.counterMelody;
        if (Array.isArray(ov.instruments)) state.instruments = ov.instruments;
        if (ov.bassAndPercussion) state.bassAndPercussion = ov.bassAndPercussion;
        if (ov.arrangementDensity) state.arrangementDensity = ov.arrangementDensity;
        if (ov.mixingAcoustics) state.mixingStyle = ov.mixingAcoustics;
        if (typeof ov.reverbDepthPercent === "number") state.reverbLevel = ov.reverbDepthPercent;
        if (ov.stereoImaging) state.stereoImaging = ov.stereoImaging;
        if (ov.dynamicContrast) state.dynamicContrast = ov.dynamicContrast;
        if (typeof ov.isInstrumental === "boolean") {
          state.mode = ov.isInstrumental ? "inst_adv" : "lyric_adv";
        }
      }
      if (parsed.structureAndLyrics) {
        const sl = parsed.structureAndLyrics;
        if (sl.themeCategory) state.themeCategory = sl.themeCategory;
        if (Array.isArray(sl.keywords)) state.selectedKeywords = sl.keywords;
        if (Array.isArray(sl.formStructure)) state.formStructure = sl.formStructure;
        if (sl.sectionTimeline) state.sectionTimeline = sl.sectionTimeline;
        if (sl.hookAndMotif) state.hookAndMotif = sl.hookAndMotif;
        if (sl.climaxDesign) state.climaxDesign = sl.climaxDesign;
        if (sl.lyricPattern) state.lyricPattern = sl.lyricPattern;
        if (sl.rhymeAndProsody) state.rhymeAndProsody = sl.rhymeAndProsody;
        if (sl.lyrics) state.generatedLyrics = sl.lyrics;
        if (sl.newStyleMatchedLyrics) state.generatedLyrics = sl.newStyleMatchedLyrics;
      }
      closeJsonModal();
      setMode(state.mode);
      drawWaveformCanvas();
      showToast("✅ 已成功解析並套用 JSON 音樂元素！");
    } catch (e) {
      alert("JSON 格式有誤，請檢查括號或引號是否完整：" + e.message);
    }
  }

  function handleJsonFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      document.getElementById("jsonEditorArea").value = e.target.result;
      showToast("📂 已讀取本機 JSON，請點擊「套用此 JSON 元素」");
    };
    reader.readAsText(file);
  }

  function downloadJsonFile() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(buildExportJson(), null, 2));
    const a = document.createElement("a");
    a.setAttribute("href", dataStr);
    a.setAttribute("download", `${state.songTitle || "music-dna"}-${state.systemId}.json`);
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("⬇️ JSON 音樂元素檔已下載");
  }

  function copyText(elementId) {
    const text = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(text).then(() => showToast("📋 已複製到剪貼簿"));
  }

  // =========================================================================
  // 12. WEB AUDIO API HARMONY MOTIF SYNTHESIZER
  // =========================================================================
  let audioCtx = null;
  let isPlaying = false;
  let playTimer = null;

  function toggleAudioPreview() {
    const btn = document.getElementById("audioBtn");
    if (isPlaying) {
      isPlaying = false;
      clearTimeout(playTimer);
      btn.textContent = "🔊 試聽和聲動機";
      return;
    }
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();

    isPlaying = true;
    btn.textContent = "⏹️ 停止和聲試聽";
    playGenreProgression();
  }

  function playGenreProgression() {
    if (!isPlaying) return;
    const progressions = {
      mandopop: [
        [246.94, 311.13, 369.99, 466.16],
        [207.65, 246.94, 311.13, 369.99],
        [164.81, 207.65, 246.94, 311.13],
        [185.00, 233.08, 277.18, 329.63]
      ],
      kpop: [
        [185.00, 220.00, 277.18, 329.63],
        [196.00, 246.94, 293.66, 369.99],
        [185.00, 220.00, 277.18, 329.63],
        [138.59, 174.61, 207.65, 246.94]
      ],
      uspop: [
        [174.61, 207.65, 261.63, 311.13],
        [138.59, 174.61, 207.65, 261.63],
        [207.65, 261.63, 311.13, 392.00],
        [155.56, 196.00, 233.08, 277.18]
      ],
      classical: [
        [138.59, 164.81, 207.65, 277.18],
        [146.83, 174.61, 220.00, 277.18],
        [155.56, 207.65, 246.94, 311.13],
        [138.59, 164.81, 207.65, 277.18]
      ]
    };

    const chords = progressions[state.systemId] || progressions.mandopop;
    const beatSec = 60 / state.bpm;
    const chordDur = beatSec * 2;
    const now = audioCtx.currentTime;

    chords.forEach((chord, cIdx) => {
      chord.forEach((freq, nIdx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = state.systemId === "kpop" ? "triangle" : "sine";
        const startTime = now + cIdx * chordDur + nIdx * 0.08;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.exponentialRampToValueAtTime(0.06, startTime + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0008, startTime + chordDur + 0.3);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(startTime);
        osc.stop(startTime + chordDur + 0.35);
      });
    });

    playTimer = setTimeout(() => {
      if (isPlaying) playGenreProgression();
    }, chords.length * chordDur * 1000);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }
  function escapeAttr(str) {
    return String(str).replace(/'/g, "\\'");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { window.renderPanel(); });
  } else {
    window.renderPanel();
  }
