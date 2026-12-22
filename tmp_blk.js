
function tmpBlk(apply) {
  var PDF = {
    '성남 분당구': [['수내', ['수내동']], ['이매', ['이매동']], ['정자', ['정자동']], ['서현', ['서현동']], ['금곡', ['금곡동', '동원동']], ['분당', ['분당동']], ['구미', ['구미동']], ['야탑', ['야탑동']]],
    '성남 판교': [['백현', ['백현동']], ['삼평', ['삼평동']], ['판교', ['판교동']], ['운중', ['운중동', '하산운동', '석운동']], ['대장', ['대장동']]],
    '서울 강동구': [['둔촌', ['둔촌동']], ['고덕', ['고덕동', '상일동']], ['명일', ['명일동']], ['암사', ['암사동']], ['길동', ['길동']], ['천호·성내', ['천호동', '성내동']], ['강일', ['강일동']]],
    '서울 동작구': [['흑석', ['흑석동']], ['사당·동작', ['사당동', '동작동']], ['상도', ['상도동']], ['노량진·본동', ['노량진동', '본동']], ['대방', ['대방동']], ['신대방', ['신대방동']]],
    '부산 해운대구': [['우동', ['우동']], ['재송', ['재송동']], ['중동', ['중동']], ['좌동', ['좌동']], ['반여', ['반여동']]],
    '부산 수영구': [['남천', ['남천동']], ['광안', ['광안동']], ['민락·수영', ['민락동', '수영동']], ['망미', ['망미동']]],
    '부산 남구': [['대연', ['대연동']], ['용호', ['용호동']], ['문현', ['문현동']], ['우암·감만', ['우암동', '감만동']]],
    '부산 연제구': [['거제', ['거제동']], ['연산', ['연산동']]],
    '부산 부산진구': [['초읍·연지', ['초읍동', '연지동']], ['전포·부전', ['전포동', '부전동']], ['양정', ['양정동']], ['부암', ['부암동']], ['당감·개금', ['당감동', '개금동']], ['가야', ['가야동']], ['범천', ['범천동']]],
    '부산 동래구': [['명장', ['명장동']]],
    '대구 수성구': [['범어', ['범어동']], ['만촌', ['만촌동']], ['황금', ['황금동', '두산동']], ['수성', ['수성동1가', '수성동2가', '수성동3가', '수성동4가']], ['시지', ['신매동', '시지동', '매호동', '노변동', '욱수동', '사월동', '고모동', '가천동']], ['지산·범물', ['지산동', '범물동']]],
    '대구 북구': [['침산·칠성', ['침산동', '칠성동1가', '칠성동2가', '노원동1가', '노원동2가', '노원동3가', '고성동1가', '고성동2가', '고성동3가']], ['복현·산격', ['복현동', '산격동', '대현동']], ['매천·도남', ['매천동', '도남동', '팔달동']], ['칠곡·동서변', ['태전동', '구암동', '국우동', '동천동', '관음동', '읍내동', '학정동', '연경동', '동변동', '서변동', '사수동']]],
    '대구 동구': [['신암·신천', ['신암동', '신천동']], ['율하·방촌', ['율하동', '방촌동', '용계동', '검사동']], ['효목·봉무·안심', ['효목동', '봉무동', '지묘동', '신서동', '각산동', '신기동', '동호동', '괴전동', '서호동', '율암동', '숙천동', '신무동']]],
    '대구 달서구': [['용산', ['용산동']], ['본리', ['본리동']], ['성서', ['이곡동', '장기동', '신당동', '호산동', '파호동', '갈산동']]],
    '울산 남구': [['옥동·신정', ['옥동', '신정동']], ['대현', ['야음동', '선암동']], ['무거', ['무거동']], ['삼산·달동', ['삼산동', '달동']]],
    '울산 중구': [['남외', ['남외동']]],
    '울산 북구': [['중산', ['중산동']]],
    '울산 동구': [['서부', ['서부동']], ['전하', ['전하동']], ['화정', ['화정동']]],
    '천안 동남구': [['신부', ['신부동', '원성동', '안서동']], ['청수·청당', ['청수동', '청당동', '삼룡동', '구성동']], ['봉명', ['봉명동']], ['용곡·신방', ['용곡동', '신방동']]],
    '청주 서원구': [['산남·수곡', ['산남동', '수곡동']], ['개신·성화', ['개신동', '성화동']], ['사직·모충', ['사직동', '모충동', '사창동']], ['분평', ['분평동']]],
    '청주 청원구': [['율량·사천', ['율량동', '사천동']], ['오창', ['오창읍']], ['내덕·우암', ['내덕동', '우암동']]],
    '청주 상당구': [['방서', ['방서동']], ['용암', ['용암동']]],
    '창원 의창구': [['유니시티', ['중동']], ['팔용', ['팔용동']], ['북면', ['북면']]]
  };
  var TG = Object.keys(PDF).concat(['안양 동안구', '안양 만안구', '용인 수지구', '서울 동대문구', '서울 마포구', '서울 성동구', '대구 중구', '울산 북구', '창원 성산구', '창원 마산회원구', '천안 서북구', '청주 흥덕구', '울산 중구', '부산 동래구', '대구 달서구']);
  var NONE = '생활권 미지정';
  var ss = SpreadsheetApp.getActive(), ds = ss.getSheetByName(CFG.DATA), n = ds.getLastRow() - 1, d = ds.getRange(2, 1, n, 17).getValues();
  var st = ss.getSheetByName(CFG.SET), sn = st.getLastRow(), sv = st.getRange(1, 6, sn, 5).getValues();
  var idx = JSON.parse(UrlFetchApp.fetch(SISE_IDX).getContentText()), DG = {}; (idx.items || idx).forEach(function (x) { DG[x.i] = x.d; });
  var dongOf = function (r) { var q = String(r[16] || ''); return q && q.indexOf('직접|') !== 0 ? (DG[q.split('|').pop()] || '') : ''; };
  // 배운 것: 지역 → 동 → 이미 나눈 생활권(가장 많은 것)
  var L = {};
  d.forEach(function (r) { var b = String(r[2]); if (!r[1] || !b || b === NONE) return; var g = dongOf(r); if (!g) return;
    var o = ((L[r[1]] = L[r[1]] || {})[g] = L[r[1]][g] || {}); o[b] = (o[b] || 0) + 1; });
  var learned = function (rg, g) { var o = L[rg] && L[rg][g]; if (!o) return ''; return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; })[0]; };
  var pdf = function (rg, g) { var P = PDF[rg] || []; for (var i = 0; i < P.length; i++) if (P[i][1].indexOf(g) >= 0) return P[i][0]; return ''; };
  var col = d.map(function (r) { return [r[2]]; }), ch = 0, byL = 0, byP = 0, left = {}, newB = {};
  d.forEach(function (r, i) {
    if (String(r[2]) !== NONE || TG.indexOf(r[1]) < 0) return;
    var g = dongOf(r), b = g ? (learned(r[1], g) || '') : '';
    if (b) byL++; else if (g) { b = pdf(r[1], g); if (b) { byP++; (newB[r[1]] = newB[r[1]] || {})[b] = 1; } }
    if (b) { col[i][0] = b; ch++; } else { var k = r[1] + ' ' + (g || '동 모름'); left[k] = (left[k] || 0) + 1; }
  });
  // 설정 생활권 줄: 지역별 기존 목록
  var have = {}; sv.forEach(function (x, i) { if (i < 2 || !x[1]) return; (have[x[1]] = have[x[1]] || []).push({ row: i + 1, name: String(x[2]), ord: Number(x[4]) || 0, vis: x[0] }); });
  var add = [], fix = [];
  Object.keys(newB).forEach(function (rg) {
    var H = have[rg] || [], names = H.map(function (h) { return h.name; }), none = H.filter(function (h) { return h.name === NONE; })[0];
    var vis = H.length ? H[0].vis : false, real = H.filter(function (h) { return h.name !== NONE; }), ord = real.reduce(function (m, h) { return Math.max(m, h.ord); }, 0);
    var want = (PDF[rg] || []).map(function (p) { return p[0]; }).filter(function (b) { return newB[rg][b] && names.indexOf(b) < 0; });
    want.forEach(function (b) { ord++; add.push([vis, rg, b, b, ord]); });
    if (none) fix.push([none.row, ord + 1]);
  });
  var leftS = Object.keys(left).sort().map(function (k) { return k + ' ' + left[k]; }).join(', ');
  console.log('미지정 → 생활권 ' + ch + '줄 (같은 동 기존 생활권 ' + byL + ' · PDF ' + byP + ') · 새 생활권 ' + add.length + '개 · 남은 미지정: ' + leftS);
  console.log('새 생활권: ' + add.map(function (a) { return a[1] + '>' + a[2] + '(' + a[4] + ')'; }).join(' '));
  if (!apply) return;
  ds.getRange(2, 3, n, 1).setValues(col);
  if (add.length) st.getRange(sn + 1, 6, add.length, 5).setValues(add);
  fix.forEach(function (f) { st.getRange(f[0], 10).setValue(f[1]); });
  Object.keys(CFG.MAIN).forEach(function (nm) { var P = PropertiesService.getDocumentProperties(); P.setProperty('dirty_' + CFG.MAIN[nm], '1'); P.deleteProperty('headsig_' + CFG.MAIN[nm]); });
  PropertiesService.getDocumentProperties().setProperty('dirty_M', '1');
  markDirty_();
  console.log('적용 끝');
  redrawAll_(ss);
  console.log('다시 그리기 끝');
}
function tmpBlkDry() { tmpBlk(false); }
function tmpBlkGo() { tmpBlk(true); }
