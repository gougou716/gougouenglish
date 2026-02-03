const wordInput = document.getElementById("word-input");
const searchBtn = document.getElementById("search-btn");
const resultContainer = document.getElementById("result-container");
const errorMessage = document.getElementById("error-message");
const loader = document.getElementById("loader");
const btnText = searchBtn.querySelector(".btn-text");

const POS_MAP = {
  noun: "名詞",
  verb: "動詞",
  adjective: "形容詞",
  adverb: "副詞",
  preposition: "介系詞",
  conjunction: "連接詞",
  interjection: "感嘆詞",
  pronoun: "代名詞",
};

const IRREGULAR_VERBS = {
  arise: ["arose", "arisen"],
  awake: ["awoke", "awoken"],
  be: ["was/were", "been"],
  bear: ["bore", "borne"],
  beat: ["beat", "beaten"],
  become: ["became", "become"],
  begin: ["began", "begun"],
  bend: ["bent", "bent"],
  bet: ["bet", "bet"],
  bid: ["bid", "bid"],
  bite: ["bit", "bitten"],
  bleed: ["bled", "bled"],
  blow: ["blew", "blown"],
  break: ["broke", "broken"],
  bring: ["brought", "brought"],
  build: ["built", "built"],
  buy: ["bought", "bought"],
  catch: ["caught", "caught"],
  choose: ["chose", "chosen"],
  come: ["came", "come"],
  cost: ["cost", "cost"],
  cut: ["cut", "cut"],
  dig: ["dug", "dug"],
  do: ["did", "done"],
  draw: ["drew", "drawn"],
  drink: ["drank", "drunk"],
  drive: ["drove", "driven"],
  eat: ["ate", "eaten"],
  fall: ["fell", "fallen"],
  feed: ["fed", "fed"],
  feel: ["felt", "felt"],
  fight: ["fought", "fought"],
  find: ["found", "found"],
  flee: ["fled", "fled"],
  fly: ["flew", "flown"],
  forbid: ["forbade", "forbidden"],
  forget: ["forgot", "forgotten"],
  forgive: ["forgave", "forgiven"],
  freeze: ["froze", "frozen"],
  get: ["got", "got/gotten"],
  give: ["gave", "given"],
  go: ["went", "gone"],
  grow: ["grew", "grown"],
  hang: ["hung", "hung"],
  have: ["had", "had"],
  hear: ["heard", "heard"],
  hide: ["hid", "hidden"],
  hit: ["hit", "hit"],
  hold: ["held", "held"],
  hurt: ["hurt", "hurt"],
  keep: ["kept", "kept"],
  know: ["knew", "known"],
  lay: ["laid", "laid"],
  lead: ["led", "led"],
  leave: ["left", "left"],
  lend: ["lent", "lent"],
  let: ["let", "let"],
  lie: ["lay", "lain"],
  lose: ["lost", "lost"],
  make: ["made", "made"],
  mean: ["meant", "meant"],
  meet: ["met", "met"],
  pay: ["paid", "paid"],
  put: ["put", "put"],
  quit: ["quit", "quit"],
  read: ["read", "read"],
  ride: ["rode", "ridden"],
  ring: ["rang", "rung"],
  rise: ["rose", "risen"],
  run: ["ran", "run"],
  say: ["said", "said"],
  see: ["saw", "seen"],
  seek: ["sought", "sought"],
  sell: ["sold", "sold"],
  send: ["sent", "sent"],
  set: ["set", "set"],
  shake: ["shook", "shaken"],
  shed: ["shed", "shed"],
  shine: ["shone", "shone"],
  shoot: ["shot", "shot"],
  show: ["showed", "shown"],
  shut: ["shut", "shut"],
  sing: ["sang", "sung"],
  sink: ["sank", "sunk"],
  sit: ["sat", "sat"],
  sleep: ["slept", "slept"],
  speak: ["spoke", "spoken"],
  spend: ["spent", "spent"],
  spring: ["sprang", "sprung"],
  stand: ["stood", "stood"],
  steal: ["stole", "stolen"],
  stick: ["stuck", "stuck"],
  strike: ["struck", "struck"],
  swear: ["swore", "sworn"],
  sweep: ["swept", "swept"],
  swim: ["swam", "swum"],
  take: ["took", "taken"],
  teach: ["taught", "taught"],
  tear: ["tore", "torn"],
  tell: ["told", "told"],
  think: ["thought", "thought"],
  throw: ["threw", "thrown"],
  understand: ["understood", "understood"],
  upset: ["upset", "upset"],
  wake: ["woke", "woken"],
  wear: ["wore", "worn"],
  win: ["won", "won"],
  write: ["wrote", "written"],
};

const IRREGULAR_ADJECTIVES = {
  good: ["better", "best"],
  bad: ["worse", "worst"],
  far: ["farther/further", "farthest/furthest"],
  little: ["less", "least"],
  much: ["more", "most"],
  many: ["more", "most"],
  old: ["older/elder", "oldest/eldest"],
  ill: ["worse", "worst"],
  late: ["later/latter", "latest/last"],
  near: ["nearer", "nearest/next"],
};

// Comprehensive Word Roots Database
const ROOTS_DB = [
  {
    root: "ann",
    meaning: "year",
    meaningZh: "年",
    examples: ["annual", "annuity", "anniversary", "perennial"],
  },
  {
    root: "bio",
    meaning: "life",
    meaningZh: "生命",
    examples: ["biology", "biography", "biosphere", "antibiotic"],
  },
  {
    root: "aud",
    meaning: "hear",
    meaningZh: "聽",
    examples: ["audio", "audience", "audible", "auditorium"],
  },
  {
    root: "dict",
    meaning: "say",
    meaningZh: "說",
    examples: ["dictionary", "predict", "dictate", "contradict"],
  },
  {
    root: "geo",
    meaning: "earth",
    meaningZh: "地球",
    examples: ["geography", "geology", "geometry", "geothermal"],
  },
  {
    root: "graph",
    meaning: "write",
    meaningZh: "寫/畫",
    examples: ["graphic", "autograph", "photography", "biography"],
  },
  {
    root: "jur",
    meaning: "law",
    meaningZh: "法律",
    examples: ["jury", "justice", "jurisdiction", "perjury"],
  },
  {
    root: "log",
    meaning: "word/reason",
    meaningZh: "字/思考",
    examples: ["logic", "dialogue", "apology", "prologue"],
  },
  {
    root: "manu",
    meaning: "hand",
    meaningZh: "手",
    examples: ["manual", "manufacture", "manuscript", "manipulate"],
  },
  {
    root: "path",
    meaning: "feel/suffer",
    meaningZh: "感覺/痛苦",
    examples: ["empathy", "sympathy", "pathology", "apathy"],
  },
  {
    root: "ped",
    meaning: "foot",
    meaningZh: "腳",
    examples: ["pedal", "pedestrian", "pedicab", "pedicure"],
  },
  {
    root: "phil",
    meaning: "love",
    meaningZh: "愛",
    examples: ["philosophy", "philanthropy", "philharmonic", "bibliophile"],
  },
  {
    root: "phon",
    meaning: "sound",
    meaningZh: "聲音",
    examples: ["phone", "symphony", "phonics", "microphone"],
  },
  {
    root: "port",
    meaning: "carry",
    meaningZh: "運送",
    examples: ["portable", "transport", "export", "import"],
  },
  {
    root: "scop",
    meaning: "look",
    meaningZh: "看",
    examples: ["microscope", "telescope", "periscope", "horoscope"],
  },
  {
    root: "scrib",
    meaning: "write",
    meaningZh: "寫",
    examples: ["describe", "scribble", "subscribe", "inscription"],
  },
  {
    root: "spec",
    meaning: "see",
    meaningZh: "看",
    examples: ["spectator", "inspect", "respect", "perspective"],
  },
  {
    root: "struct",
    meaning: "build",
    meaningZh: "建造",
    examples: ["structure", "construct", "destruct", "instruct"],
  },
  {
    root: "tele",
    meaning: "far",
    meaningZh: "遠",
    examples: ["telephone", "television", "telescope", "telepathy"],
  },
  {
    root: "vac",
    meaning: "empty",
    meaningZh: "空",
    examples: ["vacant", "vacation", "evacuate", "vacuum"],
  },
  {
    root: "vis",
    meaning: "see",
    meaningZh: "看",
    examples: ["vision", "visible", "visit", "visual"],
  },
  {
    root: "auto",
    meaning: "self",
    meaningZh: "自己",
    examples: ["automatic", "autograph", "automobile", "autonomy"],
  },
  {
    root: "bene",
    meaning: "good",
    meaningZh: "好",
    examples: ["benefit", "beneficent", "benevolent", "benediction"],
  },
  {
    root: "chron",
    meaning: "time",
    meaningZh: "時間",
    examples: ["chronic", "chronology", "synchronize", "chronicle"],
  },
  {
    root: "corp",
    meaning: "body",
    meaningZh: "身體",
    examples: ["corporation", "corpse", "corporeal", "corps"],
  },
  {
    root: "cred",
    meaning: "believe",
    meaningZh: "相信",
    examples: ["credit", "incredible", "credible", "creed"],
  },
  {
    root: "dem",
    meaning: "people",
    meaningZh: "人民",
    examples: ["democracy", "demographic", "epidemic", "demagogue"],
  },
  {
    root: "dic",
    meaning: "say",
    meaningZh: "說",
    examples: ["indicate", "dedicate", "predict", "verdict"],
  },
  {
    root: "duc",
    meaning: "lead",
    meaningZh: "引導",
    examples: ["educate", "conduct", "produce", "induce"],
  },
  {
    root: "fac",
    meaning: "make/do",
    meaningZh: "做",
    examples: ["factory", "facilitate", "artifact", "facsimile"],
  },
  {
    root: "form",
    meaning: "shape",
    meaningZh: "形狀",
    examples: ["format", "conform", "reform", "transform"],
  },
  {
    root: "fort",
    meaning: "strength",
    meaningZh: "力量",
    examples: ["fortress", "fortify", "fortitude", "comfort"],
  },
  {
    root: "fract",
    meaning: "break",
    meaningZh: "斷裂",
    examples: ["fraction", "fracture", "infraction", "refract"],
  },
  {
    root: "grad",
    meaning: "step",
    meaningZh: "步/階",
    examples: ["grade", "gradual", "graduate", "degrade"],
  },
  {
    root: "ject",
    meaning: "throw",
    meaningZh: "投/擲",
    examples: ["eject", "project", "reject", "inject"],
  },
  {
    root: "jud",
    meaning: "judge",
    meaningZh: "判斷",
    examples: ["judge", "judicial", "prejudice", "adjudicate"],
  },
  {
    root: "lect",
    meaning: "choose/gather",
    meaningZh: "挑選/收集",
    examples: ["elect", "select", "collect", "neglect"],
  },
  {
    root: "liber",
    meaning: "free",
    meaningZh: "自由",
    examples: ["liberty", "liberal", "liberate", "delivery"],
  },
  {
    root: "loc",
    meaning: "place",
    meaningZh: "地方",
    examples: ["location", "local", "allocate", "dislocate"],
  },
  {
    root: "lum",
    meaning: "light",
    meaningZh: "光",
    examples: ["luminous", "illuminate", "luminary", "translucent"],
  },
  {
    root: "mar",
    meaning: "sea",
    meaningZh: "海",
    examples: ["marine", "maritime", "submarine", "marina"],
  },
  {
    root: "mater",
    meaning: "mother",
    meaningZh: "母親",
    examples: ["maternal", "maternity", "matriculate", "matriarch"],
  },
  {
    root: "meter",
    meaning: "measure",
    meaningZh: "測量",
    examples: ["meter", "thermometer", "perimeter", "altimeter"],
  },
  {
    root: "mit",
    meaning: "send",
    meaningZh: "傳送",
    examples: ["transmit", "omit", "admit", "submit"],
  },
  {
    root: "mort",
    meaning: "death",
    meaningZh: "死亡",
    examples: ["mortal", "immortal", "mortician", "mortuary"],
  },
  {
    root: "mov",
    meaning: "move",
    meaningZh: "移動",
    examples: ["move", "movement", "remove", "motivate"],
  },
  {
    root: "mut",
    meaning: "change",
    meaningZh: "改變",
    examples: ["mutate", "mutual", "immutable", "mutation"],
  },
  {
    root: "nat",
    meaning: "born",
    meaningZh: "出生",
    examples: ["native", "nature", "nation", "innate"],
  },
  {
    root: "nav",
    meaning: "ship",
    meaningZh: "船",
    examples: ["navy", "navigate", "naval", "navigable"],
  },
  {
    root: "nom",
    meaning: "name",
    meaningZh: "名字",
    examples: ["nominal", "nominate", "denominator", "ignominy"],
  },
  {
    root: "nov",
    meaning: "new",
    meaningZh: "新",
    examples: ["novel", "novice", "innovate", "renovate"],
  },
  {
    root: "pel",
    meaning: "drive/push",
    meaningZh: "推",
    examples: ["expel", "propel", "compel", "repel"],
  },
  {
    root: "pend",
    meaning: "hang/weigh",
    meaningZh: "懸掛/衡量",
    examples: ["pendant", "depend", "suspend", "pendulum"],
  },
  {
    root: "photo",
    meaning: "light",
    meaningZh: "光",
    examples: ["photograph", "photosynthesis", "photon", "photogenic"],
  },
  {
    root: "rupt",
    meaning: "break",
    meaningZh: "斷裂",
    examples: ["interrupt", "corrupt", "erupt", "bankrupt"],
  },
  {
    root: "sect",
    meaning: "cut",
    meaningZh: "切",
    examples: ["section", "dissect", "intersect", "sector"],
  },
  {
    root: "sent",
    meaning: "feel",
    meaningZh: "感覺",
    examples: ["sentimental", "consent", "resent", "assent"],
  },
  {
    root: "sol",
    meaning: "alone",
    meaningZh: "單獨",
    examples: ["solar", "solitary", "solitude", "solo"],
  },
  {
    root: "son",
    meaning: "sound",
    meaningZh: "聲音",
    examples: ["sonar", "sonnet", "sonorous", "consonant"],
  },
  {
    root: "spir",
    meaning: "breathe",
    meaningZh: "呼吸",
    examples: ["inspire", "perspire", "respiration", "conspire"],
  },
  {
    root: "tract",
    meaning: "pull/draw",
    meaningZh: "拉",
    examples: ["attract", "distract", "contract", "extract"],
  },
  {
    root: "uni",
    meaning: "one",
    meaningZh: "一",
    examples: ["unit", "unique", "universe", "unify"],
  },
  {
    root: "ven",
    meaning: "come",
    meaningZh: "來",
    examples: ["event", "prevent", "convene", "revenue"],
  },
  {
    root: "vers",
    meaning: "turn",
    meaningZh: "轉",
    examples: ["reverse", "diverse", "inverse", "convert"],
  },
  {
    root: "vit",
    meaning: "life",
    meaningZh: "生命",
    examples: ["vital", "vitamin", "vitality", "revitalize"],
  },
  {
    root: "voc",
    meaning: "call/voice",
    meaningZh: "呼喚/聲音",
    examples: ["vocal", "vocation", "advocate", "evoke"],
  },
  {
    root: "vol",
    meaning: "wish/will",
    meaningZh: "意志",
    examples: ["volunteer", "voluntary", "benevolent", "malevolent"],
  },
];

async function translateText(text) {
  if (!text) return "";
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-TW&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    const data = await response.json();
    // Google Translate returns an array of arrays, the first element's first element is the translation
    return data[0].map((item) => item[0]).join("");
  } catch (e) {
    console.error("Translation error:", e);
    return "";
  }
}

/**
 * Checks if a word exists by querying the Dictionary API.
 * This is used to filter out invalid heuristic word forms.
 */
async function checkWordExists(word) {
  if (!word) return false;
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`,
    );
    return response.ok;
  } catch (e) {
    return false;
  }
}

function countSyllables(word) {
  word = word.toLowerCase();
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  word = word.replace(/^y/, "");
  const vowels = word.match(/[aeiouy]{1,2}/g);
  return vowels ? vowels.length : 1;
}

function getVerbForms(word) {
  if (IRREGULAR_VERBS[word.toLowerCase()]) {
    return [word, ...IRREGULAR_VERBS[word.toLowerCase()]];
  }
  // Regular verb rules
  let past;
  if (word.endsWith("e")) {
    past = word + "d";
  } else if (
    word.endsWith("y") &&
    !"aeiou".includes(word[word.length - 2].toLowerCase())
  ) {
    past = word.slice(0, -1) + "ied";
  } else if (
    /([^aeiou][aeiou][^aeiouhwxy])$/i.test(word) &&
    countSyllables(word) === 1
  ) {
    // Single syllable, CVC, double the last consonant
    past = word + word[word.length - 1] + "ed";
  } else {
    past = word + "ed";
  }
  return [word, past, past];
}

function getAdjectiveForms(word) {
  if (IRREGULAR_ADJECTIVES[word.toLowerCase()]) {
    return [word, ...IRREGULAR_ADJECTIVES[word.toLowerCase()]];
  }

  const syllables = countSyllables(word);
  if (syllables === 1) {
    let base = word;
    if (word.endsWith("e")) {
      return [word, word + "r", word + "st"];
    } else if (
      /([^aeiou][aeiou][^aeiouhwxy])$/i.test(word)
    ) {
      // Single syllable, CVC, double the last consonant
      const double = word + word[word.length - 1];
      return [word, double + "er", double + "est"];
    }
    return [word, word + "er", word + "est"];
  } else if (syllables === 2 && word.endsWith("y")) {
    const base = word.slice(0, -1);
    return [word, base + "ier", base + "iest"];
  } else {
    return [word, "more " + word, "most " + word];
  }
}

async function searchWord() {
  const word = wordInput.value.trim();
  if (!word) return;

  // UI Reset
  resultContainer.classList.add("hidden");
  errorMessage.classList.add("hidden");
  loader.style.display = "block";
  btnText.style.display = "none";
  searchBtn.disabled = true;

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    await displayResult(data[0]);
  } catch (error) {
    errorMessage.classList.remove("hidden");
  } finally {
    loader.style.display = "none";
    btnText.style.display = "block";
    searchBtn.disabled = false;
  }
}

async function displayResult(data) {
  const { word, phonetics, meanings } = data;

  // Extract UK and US phonetics and audio
  // More robust audio lookup
  const ukPhonetic =
    phonetics.find((p) => p.audio && p.audio.includes("-uk")) ||
    phonetics.find((p) => p.audio !== "");
  const usPhonetic =
    phonetics.find((p) => p.audio && p.audio.includes("-us")) ||
    phonetics.find((p) => p.audio !== "");

  const ukText = ukPhonetic?.text || phonetics[0]?.text || "";
  const usText =
    usPhonetic?.text ||
    (phonetics.length > 1 ? phonetics[1]?.text : phonetics[0]?.text) ||
    "";
  const ukAudio = ukPhonetic?.audio || "";
  const usAudio = usPhonetic?.audio || "";

  // Extract origin/etymology if available
  const origin = data.origin || "";
  const translatedOrigin = origin ? await translateText(origin) : "";

  // Find Word Roots from our database
  const foundRoots = ROOTS_DB.filter((item) =>
    word.toLowerCase().includes(item.root),
  );

  const mainTranslation = await translateText(word);

  let html = `
        <div class="result-header">
            <div class="header-left">
                <h2 class="word-display">${word}</h2>
                <div class="main-translation">${mainTranslation}</div>
                <div class="pronunciation-group">
                    <div class="pron-item">
                        <span class="region-label">UK</span>
                        <span class="phonetic">${ukText}</span>
                        <button class="audio-btn" onclick="handleAudio('${ukAudio}', '${word}', 'en-GB')" title="英式發音">
                            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.85 14,18.71V20.77C18.01,19.86 21,16.28 21,12C21,7.72 18.01,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16.02C15.5,15.29 16.5,13.77 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/></svg>
                        </button>
                    </div>
                    <div class="pron-item">
                        <span class="region-label">US</span>
                        <span class="phonetic">${usText}</span>
                        <button class="audio-btn" onclick="handleAudio('${usAudio}', '${word}', 'en-US')" title="美式發音">
                            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.85 14,18.71V20.77C18.01,19.86 21,16.28 21,12C21,7.72 18.01,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16.02C15.5,15.29 16.5,13.77 16.5,12M3,9V15H7L12,20V4L7,9H3Z"/></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="root-section family-section">
            <div class="section-title">詞彙家族與變化 (Word Family)</div>
            <div class="family-list">
                ${await (async () => {
                  const familyLines = [];
                  // 1. Current word variations by POS
                  for (const m of meanings) {
                    const chinesePos =
                      POS_MAP[m.partOfSpeech] || m.partOfSpeech;
                    const firstDef = m.definitions[0].definition;
                    const translatedDef = await translateText(firstDef);
                    // Extract a concise translation (before the first comma or period)
                    const shortTrans = translatedDef.split(/[，。,.]/)[0];
                    familyLines.push(`
                            <div class="family-item">
                                <span class="family-word" onclick="wordInput.value='${word}';searchWord()">${word}</span>
                                <span class="family-pos-tag">${chinesePos}</span>
                                <span class="family-translation">${shortTrans}</span>
                            </div>
                        `);
                  }

                  // 2. Heuristic extensions (e.g., -ing, -ed, -er)
                  const extensions = [];
                  const isVerb = meanings.some(
                    (m) => m.partOfSpeech === "verb",
                  );
                  const isNoun = meanings.some(
                    (m) => m.partOfSpeech === "noun",
                  );

                  if (isVerb) {
                    const base = word.endsWith("e") ? word.slice(0, -1) : word;
                    extensions.push({
                      w: base + "ing",
                      p: "verb",
                      label: "現在分詞",
                    });
                    extensions.push({
                      w: word + "ed",
                      p: "verb",
                      label: "過去分詞",
                    });
                  }
                  if (isNoun || isVerb) {
                    extensions.push({
                      w: word + "er",
                      p: "noun",
                      label: "相關人/物",
                    });
                  }

                  // 3. Verify existence of predicted extensions in parallel
                  const verificationPool = await Promise.all(
                    extensions.map(async (ext) => {
                      const exists = await checkWordExists(ext.w);
                      return { ext, exists };
                    })
                  );

                  for (const { ext, exists } of verificationPool) {
                    if (ext.w === word || !exists) continue;

                    const trans = await translateText(ext.w);
                    const shortTrans = trans.split(/[，。,.]/)[0] || "...";
                    familyLines.push(`
                            <div class="family-item prediction">
                                <span class="family-word" onclick="wordInput.value='${ext.w}';searchWord()">${ext.w}</span>
                                <span class="family-pos-tag">${ext.label}</span>
                                <span class="family-translation">${shortTrans}</span>
                            </div>
                        `);
                  }

                  return familyLines.join("");
                })()}
            </div>
        </div>

        ${
          foundRoots.length > 0
            ? `
            <div class="root-section manual-roots">
                <div class="section-title">常見字根分析</div>
                ${foundRoots
                  .map(
                    (r) => `
                    <div class="root-analysis-item">
                        <div class="root-heading">
                            <span class="root-text">${r.root}</span>
                            <span class="root-meaning">${r.meaning}（${r.meaningZh}）</span>
                        </div>
                        <div class="root-examples">
                            相關詞彙：${r.examples.map((ex) => `<span class="ex-word" onclick="wordInput.value='${ex}';searchWord()">${ex}</span>`).join("、")}
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        `
            : ""
        }

        ${
          origin
            ? `
            <div class="root-section dictionary-origin">
                <div class="section-title">字源歷史 (Etymology)</div>
                <div class="root-content">
                    <div class="en-origin">${origin}</div>
                    <div class="zh-origin">${translatedOrigin}</div>
                </div>
            </div>
        `
            : ""
        }
    `;

  for (const meaning of meanings) {
    const pos = meaning.partOfSpeech;
    html += `<div class="pos-section">
                <div class="pos-header">
                    <span class="pos-tag">${pos}</span>`;

    if (pos === "verb") {
      const forms = getVerbForms(word);
      html += `
                    <div class="word-forms">
                        <div class="form-badge"><span class="form-label">原形</span> ${forms[0]}</div>
                        <div class="form-badge"><span class="form-label">過去式</span> ${forms[1]}</div>
                        <div class="form-badge"><span class="form-label">過去分詞</span> ${forms[2]}</div>
                    </div>`;
    } else if (pos === "adjective") {
      const forms = getAdjectiveForms(word);
      html += `
                    <div class="word-forms">
                        <div class="form-badge"><span class="form-label">原形</span> ${forms[0]}</div>
                        <div class="form-badge"><span class="form-label">比較級</span> ${forms[1]}</div>
                        <div class="form-badge"><span class="form-label">最高級</span> ${forms[2]}</div>
                    </div>`;
    }

    html += `</div>`;
    const defs = meaning.definitions.slice(0, 2);
    for (const def of defs) {
      const translatedDef = await translateText(def.definition);
      const translatedExample = def.example
        ? await translateText(def.example)
        : "";
      html += `
                <div class="meaning-item">
                    <div class="definition">
                        <span class="en-def">${def.definition}</span>
                        <span class="zh-def">${translatedDef}</span>
                    </div>
                    ${
                      def.example
                        ? `
                        <div class="example">
                            <div class="en-ex">" ${def.example} "</div>
                            <div class="zh-ex">" ${translatedExample} "</div>
                        </div>
                    `
                        : ""
                    }
                </div>
            `;
    }
    html += `</div>`;
  }

  resultContainer.innerHTML = html;
  resultContainer.classList.remove("hidden");
}

// Global function to handle audio with fallback
function handleAudio(url, word, lang) {
  if (url && url !== "") {
    const audio = new Audio(url);
    audio.play().catch(() => {
      // If URL play fails, fallback to speech synthesis
      speakText(word, lang);
    });
  } else {
    // If no URL available, use speech synthesis
    speakText(word, lang);
  }
}

function speakText(text, lang) {
  if (!window.speechSynthesis) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  window.speechSynthesis.speak(utterance);
}

searchBtn.addEventListener("click", searchWord);

wordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchWord();
  }
});

// Focus input on load
window.onload = () => wordInput.focus();
