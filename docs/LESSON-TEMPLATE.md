# PyHero Lesson Template — STRICT RULES

Har lesson file EXACTLY is structure mein honi chahiye. Course content Hinglish medium hai
(technical terms English, explanation Hinglish). Quality bar: existing `lessons/python/day1.html`
jaisa — teaching script with analogies, real code demos with output, questions, test, homework.

## File path
`lessons/<course>/day<N>.html` — course ∈ {python, webdev, java, cpp, sql}

## Structure (copy this skeleton, fill placeholders)

```html
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Day {N} — {TITLE} | PyHero {COURSE_LABEL}</title>
<link rel="stylesheet" href="../../css/style.css">
</head>
<body>

<nav class="nav">
  <a class="logo" href="../../index.html"><span class="logo-mark">Py</span>PyHero</a>
  <a class="link" href="../../index.html">Home</a>
  <a class="link" href="../../course.html?c={COURSE}">{COURSE_LABEL} Course</a>
  <a class="link active" href="day{N}.html">Day {N}</a>
  <span class="spacer"></span>
  <span class="pill">{COURSE_LABEL} • Day {N} of {TOTAL}</span>
</nav>

<div class="wrap">

  <!-- HERO -->
  <section class="hero-mini">
    <div class="kicker">DAY {N}</div>
    <h1>{TITLE} {OPTIONAL_EMOJI_MAX_1}</h1>
    <div class="chips">
      <span class="chip">⏱️ {DURATION}</span>
      <span class="chip">{LEVEL_CHIP}</span>
      <span class="chip">🎯 {GOAL_CHIP}</span>
    </div>
  </section>

  <!-- TOC -->
  <div class="toc">
    <a href="#timetable">⏰ Time Table</a>
    <a href="#script">🗣️ Kaise Samjhana Hai</a>
    <a href="#board">📋 Board Work</a>
    <a href="#demos">💻 Live Demos</a>
    <a href="#questions">❓ Questions</a>
    <a href="#test">📝 Student Test</a>
    <a href="#homework">🏠 Homework</a>
    <a href="#checklist">✅ Checklist</a>
  </div>

  <!-- 1. TIME TABLE -->
  <h2 class="sec" id="timetable">1️⃣ Kya Padhana Hai — Class Time Table</h2>
  <table>
    <tr><th style="width:18%">Time</th><th>Topic</th><th style="width:26%">Method</th></tr>
    <!-- 6-8 rows: 0-10 min ... Last 5 min -->
  </table>

  <!-- 2. TEACHING SCRIPT -->
  <h2 class="sec" id="script">2️⃣ Student Ko Kaise Samjhana Hai (Teaching Script)</h2>
  <!-- 4-7 .card blocks. Har card: <h3>Step N: ...</h3> + .speak quote + explanation + analogy -->

  <!-- 3. BOARD WORK -->
  <h2 class="sec" id="board">3️⃣ Board Work</h2>
  <!-- 1-2 cards with key points / diagrams described in text/lists -->

  <!-- 4. LIVE DEMOS -->
  <h2 class="sec" id="demos">4️⃣ Live Demos (Code + Output)</h2>
  <!-- 3-5 demos: har demo = <div class="card"><h3>Demo N: ...</h3><pre class="src">code</pre><div class="out">output</div> + explanation -->

  <!-- 5. QUESTIONS -->
  <h2 class="sec" id="questions">5️⃣ Students Ke Common Questions</h2>
  <!-- 3-5 Q&A pairs, <p><b>Q:</b> ...<br><b style="color:var(--green)">A:</b> ...</p> -->

  <!-- 6. STUDENT TEST -->
  <h2 class="sec" id="test">6️⃣ Student Test (5 min)</h2>
  <!-- 3-5 quick questions with hidden/short answers, marks total -->

  <!-- 7. HOMEWORK -->
  <h2 class="sec" id="homework">7️⃣ Homework</h2>
  <!-- 3-5 tasks, ek challenging bonus -->

  <!-- 8. CHECKLIST -->
  <h2 class="sec" id="checklist">8️⃣ Aaj ka Checklist</h2>
  <p class="sub">Checkbox pe click karo — progress automatically save hoti hai. ✔️</p>
  <div class="checklist" id="checklist-items">
    <label><input type="checkbox" data-id="c1"><span>...</span></label>
    <!-- 5-6 items -->
  </div>

  <!-- PAGER -->
  <div class="pager">
    <a href="{PREV_HREF}"><span class="dir">← PREV</span>{PREV_TITLE}</a>
    <a href="{NEXT_HREF}"><span class="dir">NEXT →</span>{NEXT_TITLE}</a>
  </div>

</div>

<button class="back-top" id="back-top" aria-label="Back to top">↑</button>

<script src="../../js/main.js"></script>
<script>
// Checklist with saved progress
document.querySelectorAll('#checklist-items input[type=checkbox]').forEach(function(cb) {
  var key = 'pycourse-{COURSE}-d{N}-' + cb.dataset.id;
  try { cb.checked = localStorage.getItem(key) === '1'; } catch (e) {}
  cb.addEventListener('change', function() {
    try { localStorage.setItem(key, cb.checked ? '1' : '0'); } catch (e) {}
  });
});
</script>
</body>
</html>
```

## Rules
- `{PREV_HREF}` = `day{N-1}.html` ya (first day) `<a>` ki jagah `<a class="disabled" href="day{N}.html">` with PREV label "Course start"
- `{NEXT_HREF}` = `day{N+1}.html`; last day pe `<a class="disabled" href="day{N}.html">` with NEXT label "Course complete 🎓"
- Code blocks: `<pre class="src">` — HTML entities escape karo (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`)
- Syntax highlighting inline script MAT likho (main.js handle karta hai) — sirf upar wala checklist script
- Har code demo ke baad `<div class="out">` mein actual output dikhao
- `.speak` blocks = teacher ke bolne wale lines (quotes mein, analogies ke saath)
- `.tip` = pro tip, `.warn` = common mistake warning — use them
- Content Hinglish: "Python ek language hai — aur duniya ki sabse aasan languages mein se ek."
- Emoji use kam rakho (section headers mein jo template mein hai, bas) — formal platform hai
- Har lesson 400-550 lines ka hona chahiye — depth day1.html jaisi
- Checklists ke items concrete actionable hon ("Variables ka demo khud likha")
