[8/14/2026 10:04 AM] Yared: /**
 * 🤖 English Learning Telegram Bot (All-In-One Single File)
 * ቦት ቶከን፣ Gemini AI፣ የጥዋት ትምህርቶች፣ ሰዋሰው፣ ፈተና እና Web Server ሁሉንም በአንድ ፋይል!
 */

import { execSync } from 'child_process';
import fs from 'fs';
import http from 'http';

// 1. የሚያስፈልጉ ጥቅሎችን ራሱ አረጋግጦ በራስ-ሰር ይጭናል (Auto-Install Dependencies)
function ensureDependencies() {
  const deps = ['telegraf', '@google/genai', 'node-cron'];
  let needInstall = false;

  for (const dep of deps) {
    try {
      await import(dep);
    } catch (e) {
      needInstall = true;
      break;
    }
  }

  if (needInstall) {
    console.log('📦 የሚያስፈልጉ ጥቅሎች እየተጫኑ ነው (Installing dependencies)...');
    try {
      if (!fs.existsSync('package.json')) {
        fs.writeFileSync(
          'package.json',
          JSON.stringify({ type: 'module', dependencies: {} }, null, 2)
        );
      }
      execSync('npm install telegraf @google/genai node-cron --no-audit --no-fund', {
        stdio: 'inherit',
      });
      console.log('✅ ጥቅሎች በተሳካ ሁኔታ ተጭነዋል!');
    } catch (err) {
      console.error('Package install error:', err);
    }
  }
}

// 2. ዋናው የቦት እና የ AI ማስጀመሪያ ክፍል
async function startBotApplication() {
  const { Telegraf } = await import('telegraf');
  const { GoogleGenAI } = await import('@google/genai');
  const cron = (await import('node-cron')).default;

  // ቁልፎች እና ቅንብሮች (Credentials)
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8935181350:AAFkxcnUpnqw5mttkisoYXoRj0Hd1dXANHQ';
  const GEMINI_KEY = process.env.GEMINI_API_KEY || 'AQ.Ab8RN6KODmGX9uJB1oxw11v6o-NosVE1bb3Eo8rU_0eSzi9zFA';
  const PORT = process.env.PORT || 3000;

  // የተመዝጋቢዎች ዝርዝር (Subscribers)
  const subscribers = new Set(['6689699811']);

  const bot = new Telegraf(BOT_TOKEN);
  const ai = new GoogleGenAI({ apiKey: GEMINI_KEY });

  // የጥዋት ትምህርት በ AI የማዘጋጃ ፈንክሽን
  async function generateMorningLesson() {
    const prompt = You are a friendly bilingual English-Amharic language tutor.
Generate a structured, rich morning English lesson for Ethiopian learners.
Format with clean Telegram HTML tags (<b>, <i>, <code>).

Structure:
🌅 <b>የዕለቱ የጥዋት እንግሊዝኛ ትምህርት | Daily English Lesson</b>
━━━━━━━━━━━━━━━━━━━━
💎 <b>የዕለቱ አዲስ ቃል (Word of the Day)</b>
🔤 <b>Word:</b> [Word]
🗣️ <b>አነባበብ:</b> [Phonetics & በግዕዝ ፊደል ድምጽ]
🏷️ <b>ክፍለ-ቃል:</b> [Part of speech]
🇪🇹 <b>ትርጉም:</b> <b>[Rich Amharic Meaning]</b>

📌 <b>ምሳሌዎች (Examples):</b>
1. [English sentence]
   👉 <i>[Amharic translation]</i>
2. [English sentence]
   👉 <i>[Amharic translation]</i>

⚠️ <b>የተለመደ ስህተት (Common Mistake):</b>
❌ [Mistake]
✅ [Correct]

━━━━━━━━━━━━━━━━━━━━
📚 <b>የሰዋሰው ትምህርት (Grammar Bite)</b>
🎯 <b>ርዕስ:</b> [Grammar Topic in English & Amharic]
📖 <b>ማብራሪያ:</b> [Clear Amharic explanation]
📐 <b>ቀመር:</b> <code>[Formula]</code>

━━━━━━━━━━━━━━━━━━━━
🧠 <b>የዕለቱ ፈተና (Daily Quick Quiz)</b>
❓ [Multiple choice question]
A) ...
B) ...
C) ...
D) ...

━━━━━━━━━━━━━━━━━━━━
✨ <b>የዕለቱ አነቃቂ አባባል (Quote of the Day)</b>
<i>"[English Quote]"</i>
👉 <b>"[Amharic translation]"</b>;

    try {
      const res = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
      });
      return res.text;
    } catch (e) {
      console.error('Gemini error:', e);
      return 🌅 <b>የዕለቱ የጥዋት እንግሊዝኛ ትምህርት</b>\n\n💎 <b>ቃል:</b> <code>Perseverance</code> (ጽናት፣ አለመታከት)\n🗣️ <b>አነባበብ:</b> ፐርሲቪያረንስ\n\n📝 <b>ምሳሌ:</b> Learning English requires perseverance.\n👉 <i>እንግሊዝኛ መማር ጽናትን ይጠይቃል።</i>\n\n📚 <b>ሰዋሰው:</b> Simple Present vs Present Continuous\n• <i>I study English every day.</i> (የሁልጊዜ ልማድ)\n• <i>I am studying now.</i> (አሁን እየተከናወነ ያለ ድርጊት);
    }
  }

  // 3. የቦት ትዕዛዞች (Bot Commands)

  // /start
  bot.start((ctx) => {
    if (ctx.chat?.id) subscribers.add(String(ctx.chat.id));
    const name = ctx.from?.first_name || 'ወዳጄ';
    ctx.replyWithHTML(
[8/14/2026 10:04 AM] Yared: // 5. Render.com ሰርቨሩ እንዳይተኛ 24/7 የሚያቆይ ቀላል የ Web Server ክፍል
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        status: 'online',
        message: '🤖 English Learning Telegram Bot is Running 24/7!',
        activeSubscribers: subscribers.size,
        time: new Date().toISOString(),
      })
    );
  });

  server.listen(PORT, () => {
    console.log(🌐 Keep-alive server running on port ${PORT});
  });

  // ቦቱን ማስጀመር (Launch Bot)
  bot.launch()
    .then(() => {
      console.log('🎉 ቴሌግራም ቦቱ በተሳካ ሁኔታ ስራ ጀምሯል (Bot is LIVE)!');
    })
    .catch((err) => {
      console.error('❌ Bot launch failed:', err);
    });

  // Enable graceful stop
  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));
}

// መጀመሪያ ጥቅሎችን ይፈትሻል፤ ከዚያ ቦቱን ያስጀምራል
ensureDependencies().then(() => {
  startBotApplication();
});