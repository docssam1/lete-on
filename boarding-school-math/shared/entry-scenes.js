(() => {
  "use strict";

  // Colour and depth distinguish the pieces even when motion is disabled.
  function cube(x, y, i, gold = false) {
    const faces = gold ? ["#ffe691","#ffb341","#dc750f"] : ["#94d7ff","#4096fa","#2251bb"];
    return `<g transform="translate(${x} ${y})"><g class="piece" style="--i:${i}">
      <path fill="${faces[1]}" d="M-12 0 0 6V20L-12 14Z"/>
      <path fill="${faces[2]}" d="M12 0 0 6V20L12 14Z"/>
      <path fill="${faces[0]}" d="M0 -6 12 0 0 6-12 0Z"/>
    </g></g>`;
  }
  function tile(x, y, digit, i) {
    return `<g transform="translate(${x} ${y})"><g class="piece" style="--i:${i}">
      <rect width="27" height="25" rx="5" y="3" fill="#aa4f16"/>
      <rect width="27" height="25" rx="5" fill="${i===5 ? "#13446e" : i>2 ? "#fb932d" : "#ffcc58"}"/>
      <text x="13.5" y="19" font-size="18" font-weight="750" fill="${i>2 ? "#fff" : "#703407"}">${digit}</text>
    </g></g>`;
  }

  const cards = {
    amc: `<ellipse cx="62" cy="82" rx="48" ry="10" fill="#2562b1" opacity=".12"/>
      <g stroke="#eff8ff" stroke-width=".85" stroke-linejoin="round">
        ${cube(61,36,0)}${cube(48,43,1)}${cube(74,43,2)}${cube(35,50,3)}${cube(61,50,4)}
        ${cube(87,50,5)}${cube(48,57,6)}${cube(74,57,7)}${cube(61,64,8,true)}
        ${cube(61,22,4)}${cube(48,29,5)}${cube(74,29,6)}${cube(61,36,7,true)}${cube(61,8,9,true)}
      </g>`,
    aime: `<g transform="translate(60 49) rotate(-20) skewX(14) translate(-36 -36)">
      <rect y="5" width="72" height="72" rx="6" fill="#383990"/>
      <rect width="72" height="72" rx="6" fill="#827de2"/>
      <path d="M0 18H72M0 36H72M0 54H72M18 0V72M36 0V72M54 0V72" stroke="#e5deff" stroke-width="1.25"/>
      <path class="trace" pathLength="1" d="M0 72V54H36V18H54V0H72" stroke="#ffdf72" stroke-width="5" stroke-linejoin="round" fill="none"/>
      <g fill="#ffdc55" stroke="#fff" stroke-width="2"><circle cy="72" r="5.5"/><circle cx="72" r="5.5"/></g>
    </g>`,
    sasmo: `<g transform="rotate(-6 60 50)" text-anchor="middle">
      ${tile(16,62,3,0)}${tile(46,62,1,1)}${tile(76,62,4,2)}
      ${tile(31,33,4,3)}${tile(61,33,5,4)}${tile(46,4,"?",5)}</g>`,
    kmo: `<circle cx="58" cy="52" r="37" stroke="#68aeb3" stroke-dasharray="3 3" fill="#fff" fill-opacity=".55"/>
      <path d="M24 66 69 17 89 72Z" fill="#79d6c9" fill-opacity=".58" stroke="#138a84" stroke-width="2"/>
      <path d="M69 17 58 52 24 66M58 52 89 72" stroke="#138a84" stroke-dasharray="3 2" fill="none"/>
      <circle cx="58" cy="52" r="37" class="trace" pathLength="1" stroke="#087971" stroke-width="2.5" fill="none"/>
      <g class="compass" stroke-linecap="round" stroke-linejoin="round">
        <path d="M58 52 85 9 95 52" stroke="#123956" stroke-width="6" fill="none"/>
        <path d="M62 45 85 9 93 43" stroke="#ffa032" stroke-width="5" fill="none"/>
        <path d="m85 9 2-7" stroke="#123956" stroke-width="5"/>
        <circle cx="85" cy="9" r="6" fill="#fff" stroke="#193c55" stroke-width="3"/>
      </g>`,
    kangaroo: `<ellipse cx="59" cy="86" rx="40" ry="5" fill="#b34e31" opacity=".13"/>
      <path d="M1 68Q19 30 42 56" stroke="#cc714e" stroke-width="1.7" stroke-dasharray="3 5" fill="none"/>
      <g class="jumper">
        <path fill="#bb4835" d="M50 48 33 70 2 80 45 74 66 59Z"/>
        <path fill="#e95b36" d="M42 53 69 35 80 47 58 74Z"/>
        <path fill="#ff9f4f" d="M42 53 62 57 58 74Z"/>
        <path fill="#fc7643" d="M62 57 86 16 80 47Z"/>
        <path fill="#b54335" d="M80 47 86 16 94 21Z"/>
        <path fill="#ffb153" d="M84 25 100 17 116 31 95 32Z"/>
        <path fill="#db4f32" d="M87 24 77 1 94 18 96 3 100 17Z"/>
        <path fill="#a03f30" d="m80 47 18 2-6 11-1-6Z"/>
        <path fill="#dc522d" d="M62 57 77 66 55 78 78 83 43 82 58 68Z"/>
        <path fill="#993e31" d="M77 66 69 77 84 83 61 79Z"/>
        <circle cx="101" cy="24" r="1.8" fill="#552b2d"/>
      </g>`
  };

  // Miniatures use the same quantities as the worked models in the cover.
  const topicArt = {
    numbers: `<g transform="translate(9 23) rotate(-9 49 24)" stroke="#fff" stroke-width="1.3">
      ${[0, 1].map(i => `<g transform="translate(0 ${i*24})">
        <g class="piece" style="--i:${i}">
          <rect x="0" y="3" width="48" height="22" rx="3" fill="#1954ae"/>
          <rect width="48" height="22" rx="3" fill="#438deb"/>
          <text x="24" y="16" fill="white" stroke="none" font-size="19" font-style="italic">x</text>
        </g>
        ${[0, 1, 2].map(j => `<g transform="translate(${50+j*17} 0)">
          <g class="piece" style="--i:${2+j*2+i}">
            <rect y="3" width="17" height="22" rx="3" fill="#c87311"/>
            <rect width="17" height="22" rx="3" fill="#ffc451"/>
          </g></g>`).join("")}
      </g>`).join("")}
    </g>`,
    equation: `<path d="M60 22V80M41 84Q60 73 79 84Z" fill="#4171c8" stroke="#204c94" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="beam">
        <path d="M20 26H100" stroke="#204c94" stroke-width="5" stroke-linecap="round"/>
        ${[20,100].map((x,i) => `<g transform="translate(${x} 26)"><g class="pan">
          <path d="M-18 35 0 0 18 35" stroke="#43679e" stroke-width="1.7" fill="none"/>
          <path d="M-20 35H20Q18 46 0 46T-20 35Z" fill="#4183db"/>
          <path d="M-20 35H20" stroke="#204c94" stroke-width="3" stroke-linecap="round"/>
          ${i ? '<rect x="-10" y="13" width="20" height="21" rx="4" fill="#ffb835"/><text y="30">7</text>' :
          '<rect x="-15" y="18" width="17" height="16" rx="2" fill="#ffd168"/><text x="-6" y="31" font-style="italic">x</text><g fill="#fa8f25"><circle cx="6" cy="30" r="4"/><circle cx="14" cy="30" r="4"/><circle cx="10" cy="23" r="4"/></g>'}
        </g></g>`).join("")}
      </g>
      <circle cx="60" cy="26" r="7" fill="#ffbe3d" stroke="#254d91" stroke-width="3"/>`,
    function: `<path d="M13 16H107M13 31H107M13 46H107M13 61H107M20 10V82M40 10V82M80 10V82M100 10V82" stroke="#abcee2" stroke-width="1.2" fill="none"/>
      <path d="M8 76H112M60 89V6M55 12 60 6 65 12M106 71 112 76 106 81" fill="none" stroke="#1b5275" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M20 16Q60 136 100 16" fill="none" stroke="#008b83" stroke-width="4" stroke-linecap="round" class="trace" pathLength="1"/>
      ${[20,40,60,80,100].map((x,i) => `<circle class="point" style="--i:${i}" cx="${x}" cy="${76-15*(i-2)**2}" r="4.8" fill="#ffab2b" stroke="#fff" stroke-width="1.8"/>`).join("")}`,
    geometry: `<path d="M10 83H106V11Z" fill="#acd9ff"/>
      <path d="M10 83H58V47Z" fill="#5198ed"/>
      <path d="M10 83H106V11ZM58 83V47M94 83V71H106M49 83V74H58" stroke="#2059a2" fill="none" stroke-width="2.4" stroke-linejoin="round"/>
      <path class="similar" d="M10 83H58V47Z" stroke="#1556c5" stroke-width="3" stroke-linejoin="round" fill="#4b9bfa" fill-opacity=".25"/>
      <path d="M34 83A24 24 0 0 0 29.2 68.6L10 83Z" fill="#ffc544"/>
      <text x="43" y="77" font-style="italic" fill="white">θ</text>`,
    powers: `${[1,2,4,8,16].map((n,i) => `<g transform="translate(${7+21*i} 83)">
        <g class="bar" style="--i:${i}">
          <rect y="${-n*4}" width="15" height="${n*4}" rx="1.5" fill="${i===4?"#ff9f2a":"#3886e7"}"/>
          <path d="M11 0V${-n*4}H15V0Z" fill="#14345e" opacity=".18"/>
        </g></g>`).join("")}
      <path d="M3 84H116" stroke="#234e83" stroke-width="2"/>
      <path d="M14.5 79Q25 78 35.5 75T56.5 67T77.5 51T98.5 19" stroke="#1b589c" stroke-width="2.8" stroke-linecap="round" fill="none" class="trace" pathLength="1"/>`
  };

  // The formula and the drawing are one scene, so the equation can't lag behind the model.
  const lessons = {
    numbers: `<g transform="translate(24 45)">
      <rect width="105" height="57" fill="#5ba7f9" stroke="#124eae" stroke-width="2"/>
      <g class="expand"><rect x="105" width="60" height="57" fill="#ffcd68" stroke="#124eae" stroke-width="2"/>
        <text x="135" y="-10">3</text><text x="135" y="36">6</text></g>
      <text x="52" y="-10">x</text><text x="-14" y="36">2</text><text x="52" y="36">2x</text>
    </g><text class="result" x="108" y="148">2(x + 3) = 2x + 6</text>`,
    equation: `<text x="112" y="28">x + 3 = 7</text>
      <path d="M85 140H139L112 100Z" fill="#448ce7"/><path d="M17 98H207" stroke="#164884" stroke-width="5" stroke-linecap="round"/>
      <rect x="22" y="57" width="35" height="37" rx="4" fill="#74b6fd"/><text x="39" y="83">x</text>
      <g fill="#408bf0">${[0,1,2,3].map(i => `<circle cx="${129+i*20}" cy="84" r="9"/>`).join("")}</g>
      <g class="subtract" fill="#ffb023" stroke="#ce7706">
        ${[0,1,2].map(i => `<circle cx="${69+i*12}" cy="${i===1?65:85}" r="9"/><circle cx="${139+i*20}" cy="64" r="9"/>`).join("")}
      </g><text class="result" x="112" y="170">x = 4</text>`,
    // The existing quadratic GIF fills the third slot.
    function: null,
    geometry: `<path d="M30 125H178V14Z" fill="#b9dcff"/>
      <path d="M158 125V105H178M30 125H178V14Z" stroke="#185ab9" stroke-width="3" fill="none" pathLength="1" class="trace"/>
      <path d="M63 125A33 33 0 0 0 56.4 105.2L30 125Z" fill="#ffbd3a"/>
      <text x="76" y="117">θ</text><text x="96" y="56">5</text><text x="193" y="78">3</text>
      <text x="101" y="149">4</text>
      <g class="result"><text x="79" y="178">sin θ =</text>
        <text x="130" y="164" font-size="18">3</text><path d="M118 169H142" stroke="#1952a8" stroke-width="2"/><text x="130" y="188" font-size="18">5</text></g>`,
    powers: `<g transform="translate(18 116)">
      ${[1,2,4,8,16].map((n,i)=>`<g class="bar" style="--i:${i}"><rect x="${i*38}" y="${-5*n}" width="26" height="${5*n}" rx="2" fill="${i===4?"#ffb82c":"#3883e4"}"/><text x="${i*38+13}" y="${-5*n-8}" font-size="19">${n}</text></g>`).join("")}
      <path d="M-5 1H190" stroke="#154385" stroke-width="2"/>
    </g><text class="power-form" x="110" y="156">2⁴ = 16</text>
      <text class="log-form" x="110" y="156">log₂ 16 = 4</text>`
  };

  function setup() {
    const spread = document.querySelector(".study-spread");
    const papers = document.querySelector("[data-entry-paper-list]");
    const paths = document.querySelector("[data-entry-topics]");
    if (!spread || !papers || !paths) return;
    const language = document.documentElement.lang;
    const labels = language === "ko" ? {
      amc: "대수와 기하", aime: "정수론과 조합", sasmo: "규칙과 추론", kmo: "풀이와 증명", kangaroo: "도형 퍼즐"
    } : language === "zh-Hans" ? {
      amc: "代数与几何", aime: "数论与组合", sasmo: "规律与推理", kmo: "推理与证明", kangaroo: "几何拼图"
    } : {
      amc: "Algebra and geometry", aime: "Number theory", sasmo: "Logical reasoning", kmo: "Proofs", kangaroo: "Visual puzzles"
    };
    for (const item of paths.children) {
      const drawing = topicArt[item.dataset.lesson];
      if (drawing) item.querySelector(".topic-art").innerHTML =
        `<svg viewBox="0 0 120 98" focusable="false">${drawing}</svg>`;
    }
    for (const item of papers.children) {
      const drawing = cards[item.dataset.entryPaperItem];
      if (drawing) item.querySelector(".card-art").innerHTML =
        `<svg viewBox="0 0 120 98" focusable="false">${drawing}</svg>`;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    for (const panel of spread.querySelectorAll(".study-panel")) {
      const cover = panel.querySelector(".study-cover");
      const isTopic = cover.classList.contains("concepts-cover");
      const list = isTopic ? paths : papers;
      const button = panel.querySelector(".motion-switch");
      const img = cover.querySelector("img");
      const still = img.getAttribute("src");
      const stage = document.createElement("span");
      stage.className = "scene-stage";
      stage.setAttribute("aria-hidden", "true");
      img.replaceWith(stage);
      stage.append(img);
      const subtitle = document.createElement("span");
      subtitle.className = "scene-caption";
      subtitle.setAttribute("aria-hidden", "true");
      cover.firstElementChild.append(subtitle);
      const rows = () => Array.from(list.children);
      if (isTopic) {
        for (const [key, drawing] of Object.entries(lessons)) {
          if (drawing) stage.insertAdjacentHTML("beforeend",
            `<svg data-drawing="${key}" viewBox="0 0 228 192" focusable="false">${drawing}</svg>`);
        }
      }
      let timer, current, running = false;
      let hovering = null, focused = null;
      function show(row) {
        if (!row || row === current) return;
        current?.classList.remove("in-spotlight");
        current = row;
        row.classList.add("in-spotlight");
        const key = isTopic ? row.dataset.lesson : row.dataset.entryPaperItem;
        const name = document.createElement("strong");
        name.textContent = row.querySelector(isTopic ? "strong" : "h3").textContent;
        subtitle.replaceChildren(name);
        if (isTopic) {
          stage.dataset.lesson = key;
          for (const svg of stage.querySelectorAll("[data-drawing]")) {
            svg.classList.toggle("current", svg.dataset.drawing === key);
          }
        } else {
          const skill = document.createElement("span");
          skill.textContent = labels[key];
          subtitle.append(skill);
        }
      }
      function cycle() {
        clearTimeout(timer);
        if (!running || document.hidden || list.classList.contains("editing")) return;
        const chosen = focused || hovering || (isTopic && list.querySelector("details[open]"));
        const items = rows();
        show(chosen || items[(items.indexOf(current) + 1) % items.length]);
        if (!chosen) timer = setTimeout(cycle, isTopic ? 3650 : 4350);
      }
      function setMotion(on) {
        running = on;
        button.setAttribute("aria-pressed", String(on));
        panel.classList.toggle("playing", on);
        clearTimeout(timer);
        current?.classList.remove("in-spotlight");
        current = null;
        if (!on) {
          stage.querySelector(".current")?.classList.remove("current");
          delete stage.dataset.lesson;
        }
        img.src = on ? img.dataset.motion : still;
        if (on) cycle();
      }
      img.addEventListener("error", () => {
        if (img.getAttribute("src") === still) return;
        setMotion(false);
        button.hidden = true;
      });
      if (!list.firstElementChild?.querySelector(isTopic ? "strong" : "h3")) continue;
      button.hidden = false;
      button.addEventListener("click", () => setMotion(!running));
      reduced.addEventListener("change", () => setMotion(!reduced.matches));
      document.addEventListener("visibilitychange", cycle);
      for (const row of rows()) {
        if (isTopic) row.addEventListener("toggle", cycle);
        row.addEventListener("pointerenter", event => {
          if (event.pointerType === "touch") return;
          hovering = row;
          cycle();
        });
        row.addEventListener("pointerleave", () => {
          if (hovering === row) { hovering = null; cycle(); }
        });
        row.addEventListener("focusin", () => { focused = row; cycle(); });
        row.addEventListener("focusout", event => {
          if (!row.contains(event.relatedTarget)) { focused = null; cycle(); }
        });
      }
      if (!isTopic) {
        document.getElementById("entry-edit-order").addEventListener("click", cycle);
        list.addEventListener("keydown", event => { if (event.key === "Escape") cycle(); });
      }
      setMotion(!reduced.matches);
    }
  }
  document.addEventListener("DOMContentLoaded", setup);
})();
