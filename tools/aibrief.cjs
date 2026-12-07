// 네이버 AI 브리핑에 네모의꿈이 출처로 나오는지 큰 검색어마다 확인한다 (2026-12-07 추가).
// 사용: node tools/aibrief.cjs  → tools/aibrief.json 에 날짜별 기록, 화면에 요약 출력
// '네모자리'(nemojari.com)는 사장님의 다른 사이트라 따로 표시한다.
const fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const root = path.join(__dirname, '..');
const big = JSON.parse(fs.readFileSync(path.join(root, 'tools/bigterms.json'), 'utf8'));
const last = big[Object.keys(big).sort().pop()];
const extra = ['냉장고장 칸막이 제거 비용', '냉장고장 리폼 비용', '냉장고장 제작 비용', '키친핏 냉장고장 깊이', '키친핏 냉장고장 높이', '비스포크 냉장고장 깊이'];
const terms = [...new Set([...last.map(x => x.q), ...extra])];
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['iPhone 13'], locale: 'ko-KR' });
  const p = await c.newPage();
  const out = [];
  for (const t of terms) {
    let r = { q: t, ai: false, ours: false, nemojari: false, sources: [] };
    try {
      await p.goto('https://m.search.naver.com/search.naver?query=' + encodeURIComponent(t), { waitUntil: 'domcontentloaded', timeout: 45000 });
      await p.waitForTimeout(5000);
      const html = await p.content();
      const txt = await p.evaluate(() => document.body.innerText);
      const i = txt.indexOf('AI 브리핑');
      r.ai = i >= 0;
      if (r.ai) {
        const names = [...html.matchAll(/"sourceName":"([^"]{1,40})"/g)].map(m => m[1]);
        r.sources = [...new Set(names)].slice(0, 8);
        r.ours = names.some(n => n.includes('네모의꿈')) || /"(?:url|link)":"https?:\/\/(?:www\.)?nemos-dream\.com/.test(html);
        r.nemojari = names.some(n => n.includes('네모자리'));
      }
    } catch (e) { r.err = String(e).slice(0, 80); }
    out.push(r);
    console.log((r.ours ? '★' : ' ') + (r.ai ? ' AI ' : '    ') + (r.nemojari ? '자리 ' : '     ') + t + (r.ai ? '  ' + r.sources.join(', ') : ''));
  }
  await b.close();
  const f = path.join(root, 'tools/aibrief.json');
  const all = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  all[day] = out;
  fs.writeFileSync(f, JSON.stringify(all, null, 1));
  console.log(`검색어 ${out.length} | AI 브리핑 뜸 ${out.filter(x => x.ai).length} | 네모의꿈 출처 ${out.filter(x => x.ours).length} | 네모자리 출처 ${out.filter(x => x.nemojari).length}`);
})();
