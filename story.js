/* «Дневник Тоёки» v2 — the story. Prose lives in text.js (T('key')); Olga's lines are real quotes, inline. */
(() => {
'use strict';
const G = window.G;
const {
  $, store, sleep, cam, camTo, camCenter, zoomTo, frameWidth, viewW,
  scene, addLayer, removeLayer, fadeLayer, setTint, actor, letter, rain, snowfall, flash, dust, sparkle, fxEl,
  olga, toyo, say, hush, gTap, gHold, gSwipe, gDrag, gChoose, gDontTouch, gTapAll, setIdle, label,
  page, seal, PAGES, audio, show, diary, artSVG,
} = G;
const GROUND = 520;
const T = k => (window.TXT && window.TXT[k]) || ('⟨' + k + '⟩');
const frameEl = $('#frame');

/* ============ diary pages (reading order) ============ */
const P = {};
function def(id, o) { P[id] = Object.assign({ id }, o); PAGES.push(P[id]); }
const V = { // video id -> [title, date]
  cRGqXA2S9WM: ['Первая реакция детей на дачу ^^ Отдых с корейскими друзьями', '28.09.2022'],
  VFLjQkjs1N8: ['Наш новый питомец Сиба Ину^^', '14.12.2021'],
  Ux9LFzOpUDU: ['Щенок Сиба Ину один дома, скрытая камера', '17.12.2021'],
  v1N9c5cHFAk: ['Распаковка и реакция щенка Сиба-ину на автоматическую кормушку', '22.12.2021'],
  '2jfiMTBTKt4': ['Домашний влог с Такояки и Геликом ^^', '16.01.2022'],
  E0sPte57AdM: ['Корейские будни ^^ Перестановка', '06.04.2022'],
  kzPk2q_jJvQ: ['Наш участок и семейный ужин в Корее', '11.04.2022'],
  GAMgYACH4U0: ['Чему учат корейских детей? Безопасность и вкусная еда в Корее', '23.06.2022'],
  jk5pG13IxJA: ['Наша дача в Корее. Как продвигается работа?', '27.08.2022'],
  idWst4n_buI: ['Моя жизнь в Корее, о которой я мечтала ^^', '19.07.2023'],
  iqFjDU_gZVM: ['Домашний семейный влог и немного политики ^^', '21.07.2023'],
  cf8nBtFN1T0: ['Мои дачные будни в Корее', '28.07.2023'],
  FnaZEwD2MmQ: ['Мои дачные будни в Корее', '01.08.2023'],
  JtpQio2lWMM: ['Поймали курицу и приготовили плов на костре ^^', '31.10.2023'],
  LpI7yHD_akI: ['На волоске от беды в заснеженной Корее', '23.12.2023'],
  gUMkF9mSW7Q: ['Реснички Сони и мои дачные дела ^^', '27.01.2024'],
  l6zInH0TSbQ: ['Мои цыплята ^^', '29.02.2024'],
  GFTfmdvyYF0: ['Навожу порядок и сажаю рассаду ^^', '04.03.2024'],
  E19jympuKsc: ['Куры, утки и много болтовни ^^', '21.03.2025'],
  '9PDpVkDOagc': ['Как дети дачу полюбили / Новые питомцы', '06.09.2024'],
  fYbR1LdmPpo: ['Тоёка охотник и новинки для ванной комнаты', '26.11.2024'],
  H26dJzqTd9c: ['Новый щенок и день рождения Софии / Часть 1', '09.11.2024'],
  ZhA5w71sZ5c: ['Как мы собак знакомили / Дача влог', '08.04.2025'],
  p7wuNp6saNs: ['Между домом и дачей в Южной Корее', '15.04.2025'],
  yIEmrxLHLDY: ['Стройка на даче / Тоёка сбежал', '12.05.2025'],
  xQtQIxHAEdw: ['Новый питомец и куча проблем на корейской даче', '06.08.2025'],
  jyVCkDrpfz8: ['Крупный облом с поездкой и немного политики ^^', '29.10.2025'],
  ZaRHafqmUDM: ['Люблю канны и ненавижу гусей ^^', '04.11.2025'],
  dpCkZmO_A0: ['Мифы о Корее / Дачный влог', '13.11.2025'],
  '45hx88iNL0A': ['Установила камеры на даче, наряжаем ёлку', '31.12.2025'],
  xk2jMhj89iw: ['Дачный детектив или как Тоёка курицу защищал', '20.01.2026'],
  v8iUtK3Zi_E: ['Я облажалась! Кот сожрал цыплят, но собака спасла утку', '03.02.2026'],
  '4de8rthojA0': ['Большой обзор участка', '14.04.2026'],
  hCNSLraDJXE: ['Новая собачка и немного дачной жизни', '18.11.2026'],
  '4VbbDHtgptQ': ['Уезжали со слезами ㅠㅠ Или как дети отдыхали на моей даче', '11.08.2026'],
};
// keys with '-' can't be identifiers; map back
const VID = k => ({ kzPk2q_jJvQ: 'kzPk2q-jJvQ', idWst4n_buI: 'idWst4n-buI', iqFjDU_gZVM: 'iqFjDU-gZVM', LpI7yHD_akI: 'LpI7yHD-akI', dpCkZmO_A0: 'dpCkZmO-_A0' }[k] || k);
function src(k, t) { return { vid: VID(k), t, title: V[k][0], vdate: V[k][1] }; }


def('p-dance', { art: 'toyo-embarrassed', chapter: 'Пролог', date: '28 сентября 2022 · ночь на даче', voice: T('pg.dance'),
  ...src('cRGqXA2S9WM') });
def('p-stairs', { art: 'chimin-horror', chapter: 'Глава 1 · Шерстяной носочек', date: '14 декабря 2021', voice: T('pg.stairs'),
  quote: 'Ты что, это собака на лестницу? Ты ж не кошка!', ...src('VFLjQkjs1N8', 726) });
def('p-pad', { art: 'toyoka-puppy-sit', chapter: 'Глава 1 · Шерстяной носочек', date: '14 декабря 2021', voice: T('pg.pad'),
  quote: 'Она пахнет шерстяным носочком', ...src('VFLjQkjs1N8', 1504) });
def('p-sweater', { art: 'pup-betrayed', chapter: 'Глава 2 · Такояки', date: '17 декабря 2021', voice: T('pg.sweater'),
  quote: 'Сиба-ину, друзья, как поросята, которых вот режут, вот так он может визжать! Все соседи, наверное, думают, что мы тут собаку убиваем, а мы всего лишь ему одежду примеряем… Смотрит как на предателя!', ...src('Ux9LFzOpUDU', 1218) });
def('p-poddelka', { art: 'toyoka-puppy-greet', chapter: 'Глава 2 · Такояки', date: '17 декабря 2021', voice: T('pg.poddelka'),
  quote: 'Чё ты так радуешься-то? Я тебя хвалила, что ты независимая собака… Поломалась моя сиба-ину, что-то подделочка какая-то! Подделка! Давайте мне нормальную сиба-ину!', ...src('Ux9LFzOpUDU', 668) });
def('p-takoyaki', { art: 'toyoka-puppy-curl', chapter: 'Глава 2 · Такояки', date: '16 января 2022', voice: T('pg.takoyaki'),
  quote: 'Миланка назвала Тоёку Такояки — так вот у меня приклеилось с тех пор', ...src('2jfiMTBTKt4', 296) });
def('p-wallpaper', { art: 'wallpaper-torn', chapter: 'Глава 3 · Самурай', date: '11 апреля 2022', voice: T('pg.wallpaper'),
  quote: 'Обои… отомстил, козёл! … Пока папа дома заклеивает обои, Тоёку выгнали, да, он наказан', ...src('kzPk2q_jJvQ', 1197) });
def('p-creek', { art: 'toyo-shocked', chapter: 'Глава 3 · Самурай', date: '23 июня 2022', voice: T('pg.creek'),
  quote: 'Городской парень, такой же как Ангелина, не может даже из ручья попить… намочил лапы, чуть не помер со страху', ...src('GAMgYACH4U0', 395) });
def('p-rock', { art: 'toyoka-adult-lie', chapter: 'Глава 3 · Самурай', date: '27 августа 2022', voice: T('pg.rock'),
  quote: 'Зачем кровать этой собаке — самый удобный камень в мире, дрыхнет!', ...src('jk5pG13IxJA', 1880) });
def('p-doghouse', { art: 'toyoka-adult-peek', chapter: 'Глава 3 · Самурай', date: '28 сентября 2022', voice: T('pg.doghouse'),
  quote: 'Ночью шёл дождь, он залез в эту будку с горем пополам, теперь не вылезает оттуда — то было не затащишь, теперь не вытащишь', ...src('cRGqXA2S9WM', 1252) });
def('p-car', { art: 'toyoka-adult-window', chapter: 'Глава 4 · Деревенская собачка', date: '19 июля 2023', voice: T('pg.car'),
  quote: 'Опять его укачивает…', ...src('idWst4n_buI', 338) });
def('p-net', { art: 'toyo-love', chapter: 'Глава 4 · Деревенская собачка', date: '19 июля 2023', voice: T('pg.net'),
  quote: 'По факту вот эта сетка у нас сделана была исключительно из-за Тоёки… мне жалко его было привязывать к будке, мне хотелось, чтобы он бегал туда-сюда, гулял', ...src('idWst4n_buI', 785) });
def('p-village', { art: 'toyoka-adult-run', chapter: 'Глава 4 · Деревенская собачка', date: '21 июля 2023', voice: T('pg.village'),
  quote: 'Тоёка наш сейчас там на даче один, ну с курочками… не привязываю ничего, он там гуляет, курочек сторожит. Тоёка совсем стал деревенской собачкой', ...src('iqFjDU_gZVM', 1190) });
def('p-raccoon', { art: 'raccoon-hiss', chapter: 'Глава 4 · Деревенская собачка', date: 'лето 2023 · полтретьего ночи', voice: T('pg.raccoon'),
  quote: 'Один раз Тоёка здесь сцепился с енотом… в полтретьего ночи… Тоёка орёт как резаный, и енот орёт… мне показалось, что Тоёка дерётся с каким-то привидением… на трясущихся ногах просто вышла и пошла их разнимать', ...src('cf8nBtFN1T0', 1197) });
def('p-hachiko', { art: 'toyoka-adult-sit', chapter: 'Глава 4 · Деревенская собачка', date: '1 августа 2023', voice: T('pg.hachiko'),
  quote: 'Что там так романтично сидишь, как Хатико в тумане? Счастье ему здесь, конечно, раздолье! Где ещё так побегаешь в Корее? Нигде… здесь просто рай для животных', ...src('FnaZEwD2MmQ', 101) });
def('p-bread', { art: 'bread-half', chapter: 'Глава 4 · Деревенская собачка', date: '31 октября 2023', voice: T('pg.bread'),
  quote: 'Он так любит хлебушек, друзья, просто какой-то пипец: дай ему на выбор кусок мяса и хлебушек — он схватит этот хлебушек и убежит… половину съест, а половину ходит по всему участку и закапывает', ...src('JtpQio2lWMM', 354) });
def('p-exile', { art: 'toyo-determined', chapter: 'Глава 4 · Деревенская собачка', date: 'зима 2023–2024', voice: T('pg.exile'),
  quote: 'Тоёка, друзья, у нас сейчас живёт дома, потому что он научился убегать отсюда… просто зубами разгрызает, пролезает и убегает… привязывать я его не хочу, пришлось отвезти его домой', ...src('l6zInH0TSbQ', 1058) });
def('p-vzad', { art: 'toyoka-adult-hanbok', chapter: 'Глава 4 · Деревенская собачка', date: '4 марта 2024', voice: T('pg.vzad'),
  quote: 'У него начали течь глаза, так как он привык к улице… Короче, ему дома хреново, нужно его срочно везти взад на дачу. Да: «Отвезите меня взад, мне здесь хреново, я тут сдохну! Мало того что жарко, так ещё одевают всякое!»', ...src('GFTfmdvyYF0', 751) });
def('p-home', { art: 'toyo-happy', chapter: 'Глава 4 · Деревенская собачка', date: 'лето 2024', voice: T('pg.home'),
  quote: 'Сейчас его отвези домой — он ни одного дня, наверное, там не проживёт, с ума сойдёт в этих четырёх стенах', ...src('E19jympuKsc', 431) });
def('p-jindo', { art: 'toyo-smug', chapter: 'Глава 5 · Акела', date: '2024', voice: T('pg.jindo'),
  quote: 'Недавно соседка приходила… чиндо… раза в два больше, чем Тоёка… он как волк себя ведёт', ...src('fYbR1LdmPpo', 185) });
def('p-hunter', { art: 'fight-cloud', chapter: 'Глава 5 · Акела', date: 'ноябрь 2024', voice: T('pg.hunter'),
  quote: 'Казалось бы, такая миленькая, хорошенькая сиба — и такая машина смерти!', ...src('fYbR1LdmPpo', 80) });
def('p-akela', { art: 'wolf-shadow', chapter: 'Глава 5 · Акела', date: 'ноябрь 2024', voice: T('pg.akela'),
  quote: 'Это не Тоека! Это целый Акелла! И он не промахивается. А уж на камне, так вообще вожак стаи волков на отдыхе.', who: 'комментарий зрительницы · 722 ♥ и сердечко от Оли', ...src('fYbR1LdmPpo') });
def('p-neutral', { art: 'valera-happy', chapter: 'Глава 6 · Таёшечкин', date: '8 апреля 2025', voice: T('pg.neutral'),
  quote: 'Вышли за пределы участка — и всё, нет никакой агрессии… На нейтральной территории нужно собак знакомить.', ...src('ZhA5w71sZ5c', 2414) });
def('p-cups', { art: 'cups', chapter: 'Глава 6 · Таёшечкин', date: '15 апреля 2025', voice: T('pg.cups'),
  quote: 'Ты же уже старенький, куда ты столько бегаешь? … Тоёка сам стал щенком… они вместе носятся, как кони', ...src('p7wuNp6saNs', 521) });
def('p-sibas', { art: 'toyoka-adult-wings', chapter: 'Глава 6 · Таёшечкин', date: '12 мая 2025 · 5 утра', voice: T('pg.sibas'),
  quote: 'У нас сейчас 5:00 утра… Тоёка у нас вчера убежал… Замок целый, он не поломан… Удержать их невозможно. Они научатся летать, но они всё равно убегут. Это сибы.', ...src('yIEmrxLHLDY', 995) });
def('p-shlyalsya', { art: 'toyoka-adult-sneak', chapter: 'Глава 6 · Таёшечкин', date: '12 мая 2025', voice: T('pg.shlyalsya'),
  quote: 'Здравствуйте. Ты где был? Шлялся сутки. Иди сюда, Тоёка. Иди мяско дам… Сейчас подойду — он убежит, кажется, опять привяжут…', ...src('yIEmrxLHLDY', 1317) });
def('p-nosik', { art: 'nosik-kitten', chapter: 'Глава 7 · Герой нашего времени', date: '6 августа 2025', voice: T('pg.nosik'),
  quote: 'Я котёнка назвала Носик, потому что у него очень длинный носик', ...src('xQtQIxHAEdw', 10) });
def('p-tsar', { art: 'toyoka-adult-proud', chapter: 'Глава 7 · Герой нашего времени', date: 'октябрь — ноябрь 2025', voice: T('pg.tsar'),
  quote: 'Булка на ножках! Ты же моя радость, ты моя безупречная собака, особенно в сравнении с другими… Никогда я не был таким царём!', ...src('ZaRHafqmUDM', 195) });
def('p-restaurant', { art: 'chicken-chopped', chapter: 'Глава 7 · Герой нашего времени', date: '13 ноября 2025', voice: T('pg.restaurant'),
  quote: 'Возможно, она выглядит для него слишком реалистично… Он говорит: «Я не убийца, Оля. Сделай мне, как в ресторане»… Ещё бы белую скатерть накрыли мне и на тарелочку положили', ...src('dpCkZmO_A0', 783) });
def('p-eggs', { art: 'toyoka-adult-heist', chapter: 'Глава 7 · Герой нашего времени', date: 'январь 2026 · камера №2', voice: T('pg.eggs'),
  quote: 'За яйцами так ходит, как на фабрику, по расписанию', ...src('xk2jMhj89iw', 250) });
def('p-hen', { art: 'ledger', chapter: 'Глава 7 · Герой нашего времени', date: 'январь 2026', voice: T('pg.hen'),
  quote: 'Я думаю, что Тоёка эту курицу отбил… Камера не врала… Собака спасла. Ой, я не могу, я сейчас расплачусь, друзья. И моя Таёшечка спасла курицу!', ...src('xk2jMhj89iw', 905) });
def('p-duck', { art: 'manty', chapter: 'Глава 7 · Герой нашего времени', date: '14 января 2026 · около 22:00', voice: T('pg.duck'),
  quote: 'Где герой нашего времени? Где моя героическая сиба? Ты единственный у нас не зря ешь корм!', ...src('v8iUtK3Zi_E', 524) });
def('p-king', { art: 'nosik-offended', chapter: 'Глава 7 · Герой нашего времени', date: 'февраль 2026', voice: T('pg.king'),
  quote: 'Тоёка, ты что, рыжий диктатор? Ты Ким Чен Ын? Ты зачем кота выгнал-то?', ...src('v8iUtK3Zi_E', 1350) });
def('p-fur', { art: 'nest-tree', chapter: 'Эпилог', date: '14 апреля 2026', voice: T('pg.fur'),
  quote: 'Сезон линьки у Тоёки совпадает с сезоном гнездования у маленьких лесных птичек… Забирают вот эту его шерсть и вьют из неё гнёзда себе', ...src('4de8rthojA0', 2477) });
def('p-arrest', { art: 'toyoka-adult-sulk', chapter: 'Эпилог', date: '18 ноября 2026', voice: T('pg.arrest'),
  quote: 'Он на Пушкина смотрит как на какое-то недоразумение. Ты вообще что? Курица, собака, мышь. Ты что вообще такое?', ...src('hCNSLraDJXE', 1260) });
def('p-last', { art: 'toyoka-adult-run', chapter: 'Эпилог', date: '26 декабря 2026', voice: T('pg.last'),
  quote: 'Вот так мы выглядим с Таёкой, когда гости уехали. Свобода!', ...src('4VbbDHtgptQ', 1496) });

/* ============ helpers ============ */
const PUP = 'toyoka-puppy-', AD = 'toyoka-adult-';
// manga / cloud items
const I = (img, x = 50, y = 100, h = 85, o = {}) => Object.assign({ img, x, y, h }, o);
const F = (img, o = {}) => I(img, o.x ?? 50, o.y ?? 104, o.h ?? 100, o);
const SFX = (text, x, y, size = 15, o = {}) => Object.assign({ text, kind: 'sfx', x, y, size }, o);
const CAP = (text, x = 50, y = 4, o = {}) => Object.assign({ text, kind: 'caption', x, y }, o);
const DOG = (text, x = 50, y = 4, o = {}) => Object.assign({ text, kind: 'dog', x, y }, o);
const QT = (text, src, x = 50, y = 4, o = {}) => Object.assign({ text, src, kind: 'quote', x, y }, o);
const TXT = (text, kind, x, y, o = {}) => Object.assign({ text, kind, x, y }, o);
const olgaQ = (text, srcLabel) => olga(text, { src: srcLabel });

function puppyIdle(d) {
  if (d.busy) return; d.busy = true;
  const keep = d.name; d.pose(PUP + 'belly'); audio.yip();
  letter(T('idle.roly'), d.x, d.y - 120, { size: 26 });
  setTimeout(() => { d.pose(keep); d.busy = false; }, 1300);
}
function adultIdle(d) {
  if (d.busy) return; d.busy = true;
  d.add('wag'); d.hop(); d.say('♥', { ms: 1200 }); audio.yip();
  setTimeout(() => { d.rm('wag'); d.busy = false; }, 1300);
}
async function walk(d, x, o = {}) { const pose = o.pose || (d.name.includes('puppy') ? PUP + 'walk' : AD + 'walk'); const back = o.back || d.name; d.pose(pose); await d.move(x, o); d.pose(back); }
async function follow(d, x, { speed = 480, pose = AD + 'run', back } = {}) {
  const dur = Math.abs(x - d.x) / speed * 1000;
  d.pose(pose);
  await Promise.all([d.move(x, { dur, anim: 'running' }), camCenter(x, dur, 'linear')]);
  if (back) d.pose(back);
}
async function digFor(d, ms = 2400) {
  const keep = d.name; d.pose(AD + 'dig'); d.add('shake');
  const t0 = performance.now();
  while (performance.now() - t0 < ms) { dust(d.x - (d.flipped ? -50 : 50), GROUND, 700); audio.sfx('dog-dig', { vol: .7 }); await sleep(600); }
  d.rm('shake'); d.pose(keep);
}
function night(on, tint = on ? 'night' : '') {
  if (on) { addLayer('night', 1); frameEl.style.backgroundColor = '#1a2744'; }
  else { removeLayer('night'); frameEl.style.backgroundColor = '#8fbadb'; }
  setTint(tint);
}
function chapterDone(n) { const s = store.get(); if ((s.chapter ?? -1) < n) store.patch({ chapter: n }); }
async function cut(card, build) { // fade out, optional time card, build the next scene; reveal after the caller placed its actors
  hush(); label('');
  await G.fadeOut(500);
  if (card) await G.timecard(card);
  await build();
  setTimeout(() => G.fadeIn(650), 0);
}
const swap = build => cut(null, build);

/* the Jindo runs away — shown, not told (used in ch5 and the demo) */
async function jindoFlee(jindo, d) {
  jindo.rm('silhouette'); jindo.add('shake'); jindo.say('sweat', { ms: 1800 }); jindo.say('!!', { ms: 1200, dy: -30 });
  audio.sfx('dog-whine', { vol: .7, rate: .8 }); letter(T('c5.oops'), jindo.x, jindo.y - 250, { size: 26 });
  await sleep(700); jindo.rm('shake');
  jindo.flip(true); d.pose(AD + 'run'); d.flip(true);
  const target = cam.x - 340;
  let dusting = true;
  (async () => { while (dusting) { dust(jindo.x + 90, GROUND, 700); await sleep(220); } })();
  letter(T('c5.flee.sfx'), jindo.x - 40, 260, { size: 38, rot: -8, ms: 2200 });
  await Promise.all([
    jindo.move(target, { dur: 1500, anim: 'running' }),
    d.move(cam.x + 60, { dur: 1500, anim: 'running' }),
    (async () => { for (let i = 0; i < 3; i++) { audio.bark(); letter('ГАВ!', d.x - 40, d.y - 190, { size: 30 }); await sleep(450); } })(),
    camTo(cam.x - 160, 1500, 'ease-out'),
  ]);
  dusting = false; jindo.remove();
  await G.manga({ layout: 'splash', panels: [
    { bg: 'lines', items: [I('jindo', 32, 92, 46, { flip: true, cls: 'slidein' }), SFX(T('c5.flee.sfx'), 36, 8, 15), F('toyo-smug', { x: 78, h: 52, y: 102 }), DOG(T('c5.flee'), 74, 10, { w: 44 })] },
  ] });
  d.flip(false); d.pose(AD + 'walk'); await d.move(cam.x + 200, { speed: 160 });
  d.pose(AD + 'proud'); d.say('sparkle');
}
/* chicken → restaurant memory → chicken → memory → chicken (used in ch7 and the demo) */
async function chickenLook(g, chick) {
  const mem = [I('restaurant', 50, 100, 100), TXT(T('c7.cut'), 'sfx', 50, 46, { size: 17, rot: -6 }), SFX('?', 88, 4, 22)];
  g.say('?'); await sleep(900);
  let c = G.cloud(g, { kind: 'memory', items: mem }); await G.waitTap(); await c.close();
  letter(T('c7.notcut'), chick.x, chick.y - 100, { size: 26, ms: 2600 }); g.say('…'); await sleep(1500);
  c = G.cloud(g, { kind: 'memory', items: mem }); await G.waitTap(); await c.close();
  letter(T('c7.notcut') + '!!', chick.x, chick.y - 110, { size: 34, rot: 6, ms: 3000 }); g.say('!?');
  await sleep(900);
}

/* ============ PROLOGUE ============ */
async function prologue() {
  await seal({ n: 0, title: 'Та самая ночь', stamp: 'Дорогой дневник', years: 'сентябрь 2022', sub: T('seal.p0') });
  await cut({ date: '28 сентября 2022', place: T('tc.p0') }, async () => {
    scene({ bg: 'dacha', layers: ['night', 'dacha-2022'], sky: '#1a2744', tintName: 'night' });
    await camCenter(1200, 0);
  });
  audio.ambient('fire');
  actor('campfire', { x: 1185, z: 6, scale: .8 });
  const dh = actor('doghouse-2022', { x: 1385, z: 6, scale: .8 });
  const dog = actor(AD + 'sit', { x: 1300, z: 8, flip: true, scale: .8 }); setIdle(dog, adultIdle);
  await toyo(T('p0.calm'));
  const dn = actor('dancers', { x: 1050, z: 7, scale: .55 });
  await dn.enter('left', 1050, { speed: 140 });
  audio.tune('run'); dn.add('walking');
  dog.say('!'); await sleep(1500);
  await G.manga({ layout: '3t', panels: [
    { bg: 'night', items: [I('dancers', 50, 100, 82, { cls: 'pulse' }), SFX('ТЫЦ-ТЫЦ', 26, 8, 15, { cls: 'dark' }), SFX('♪♫', 84, 6, 13, { rot: 12, cls: 'dark' }), CAP(T('p0.cap1'), 80, 62, { w: 50 })] },
    { bg: 'speed', items: [F('toyo-shocked'), SFX('?!', 78, 4, 22)] },
    { bg: 'pink', items: [F('toyo-embarrassed', { h: 92 }), DOG(T('p0.diary'), 50, 4, { w: 94 })] },
  ] });
  audio.tune(null);
  dog.flip(false); dog.pose(AD + 'walk'); dog.el.style.zIndex = 5; // behind the doghouse
  await dog.move(1385, { speed: 110 });
  dh.say('…', { ms: 2200 });
  await toyo(T('p0.hide'));
  await toyo(T('p0.start'));
  await page(P['p-dance']);
  audio.stopAll();
}

/* ============ CHAPTER 1 ============ */
async function ch1() {
  await seal({ n: 1, title: 'Шерстяной носочек', stamp: 'Носочек', years: 'декабрь 2021', sub: T('seal.c1') });
  await cut({ date: '14 декабря 2021', place: T('tc.c1') }, async () => {
    scene({ bg: 'home-outside' }); rain(true); await camCenter(470, 0);
  });
  audio.ambient('rain');
  audio.sfx('car-door'); await sleep(500);
  const olga1 = actor('olga-happy', { x: 255, z: 6, scale: .68 }); await olga1.appear(300);
  const gelik = actor('gelik-happy', { x: 335, z: 7, scale: .72 }); await gelik.appear(300);
  const dad1 = actor('songgeun', { x: 695, z: 6, scale: .70, flip: true }); await dad1.appear(300);
  await Promise.all([
    gelik.move(450, { speed: 90 }),
    olga1.move(345, { speed: 80 }),
  ]);
  gelik.add('shake'); gelik.say('♥', { ms: 2500, dy: -10 }); olga1.say('♥', { ms: 1800, dy: -8 });
  const pup0 = actor(PUP + 'walk', { x: 360, z: 9 }); await pup0.appear(300);
  await walk(pup0, 530, { speed: 100, back: PUP + 'stand' }); setIdle(pup0, puppyIdle);
  await toyo(T('c1.rain1'));
  await toyo(T('c1.rain2'));
  audio.sfx('door'); G.glow(635, 460, { r: 140 });
  pup0.say('?'); await sleep(700);
  await walk(pup0, 630, { speed: 90 });
  await Promise.all([
    pup0.fade(false, 500),
    gelik.move(600, { speed: 90 }).then(() => gelik.fade(false, 400)),
    olga1.move(575, { speed: 90 }).then(() => olga1.fade(false, 400)),
    dad1.fade(false, 500),
  ]);
  rain(false);
  await G.iris(false, { x: 62, y: 72 });
  scene({ bg: 'home' }); await camCenter(420, 0);
  audio.ambient('room');
  const pen = actor('playpen', { x: 470, z: 11 }); // the pen is in front: he is inside, behind the bars
  const pup = actor(PUP + 'greet', { x: 470, y: GROUND - 34, z: 8 }); setIdle(pup, puppyIdle); // paws up on the pen edge, peeking out
  await G.iris(true, { x: 50, y: 70 });
  await olgaQ('Наотрез отказывается сидеть, смысла в этом вольере нет', '17.12.2021');
  for (let i = 0; i < 3; i++) { pen.add('shake'); audio.sfx('fence-rattle', { vol: .4, rate: 1.4 }); await sleep(260); pen.rm('shake'); await sleep(200); }
  pup.pose(PUP + 'walk'); await pup.move(540, { y: GROUND - 4, dur: 500 }); pup.el.style.zIndex = 12; await pup.move(590, { y: GROUND, dur: 400 });
  pup.pose(PUP + 'stand'); pup.say('!');
  await toyo(T('c1.free'));
  pen.fade(false, 800).then(() => pen.remove());

  // free roam the city townhouse as puppy Toyoka before climbing the stairs
  const olgaHome = actor('olga-happy', { x: 335, z: 6, scale: .8 }); await olgaHome.appear(300);
  const chimin = actor('chimin-shocked', { x: 1060, y: 262, z: 5, flip: true });
  await chimin.move(930, { speed: 120 }); chimin.flip(true);
  await G.roam({
    dog: pup, puppy: true, bounds: [95, 680],
    goalText: 'Осмотри новый дом или беги к лестнице (Чимин наверху!)',
    hotspots: [
      { id: 'sofa', x: 185, label: 'Понюхать диван', markerY: 400, onUse: async (p, ctx) => {
        audio.sfx('dog-sniff'); p.say('?'); ctx.toast('Пахнет новыми людьми. Мягенько!'); await sleep(500);
      } },
      { id: 'olga-ch1', x: 335, label: 'Оля', markerY: 265, onUse: async (p, ctx) => {
        olgaHome.hop(); olgaHome.say('♥', { ms: 1600 }); audio.yip(); p.say('♥');
        ctx.toast('Мама снимает меня на камеру — надо выглядеть прилично!'); await sleep(550);
      } },
      { id: 'plant', x: 565, label: 'Понюхать цветок', markerY: 365, onUse: async (p, ctx) => {
        audio.sfx('dog-sniff'); p.pose(PUP + 'sit'); p.say('!?');
        ctx.toast('Съела листик… ой, фу-у, зря я это!'); await sleep(650);
      } },
      { id: 'stairs', x: 645, label: 'К лестнице ▸', markerY: 385, goal: true, onUse: async p => {
        p.say('!'); await sleep(200);
      } },
    ],
    onBark: async (p, near, ctx) => {
      chimin.hop(); chimin.say('!?', { ms: 1200 }); audio.sfx('cat-hiss', { vol: .35 });
      ctx.toast('Чимин сверху в шоке!'); await sleep(420);
    },
  });
  olgaHome.fade(false, 400).then(() => olgaHome.remove());

  // moment 1: the stairs
  await camCenter(790, 900);
  pup.say('?'); await sleep(400);
  const steps = [[650, 520], [705, 472], [760, 424], [815, 376], [870, 328]];
  await walk(pup, 630, { speed: 180 });
  await gTap({ at: { x: 700, y: 440 }, times: steps.length, text: T('g.climb'), onTap: async i => {
    pup.pose(PUP + 'climb'); const [x, y] = steps[i]; await pup.move(x + 30, { y, dur: 280, anim: '' }); audio.yip();
  } });
  chimin.hop(); chimin.say('!?', { ms: 2000 }); audio.sfx('cat-hiss', { vol: .5 });
  await G.manga({ layout: '2v', panels: [
    { bg: 'speed', enter: 'zoom', items: [F('chimin-horror', { x: 30, h: 100 }), QT('Ты что, это собака на лестницу? Ты ж не кошка!', 'Оля · за кота · 14.12.2021', 64, 8, { w: 66 })] },
    { bg: 'pink', items: [F('pup-happy', { x: 70 }), DOG(T('c1.smug'), 36, 10, { w: 62 })] },
  ] });
  pup.pose(PUP + 'belly'); pup.add('shake'); await pup.move(640, { y: GROUND, dur: 900, anim: '' }); pup.rm('shake'); pup.pose(PUP + 'sit');
  letter(T('c1.ball'), 640, 400, { size: 26 });
  await page(P['p-stairs']);

  // moment 2: the pee pad, put down by Olga's hand
  await camCenter(520, 800);
  pup.pose(PUP + 'stand');
  await toyo(T('c1.toilet'));
  const hand = await G.handIn('olga-hand', 410, GROUND - 20, { stay: true });
  const pad = actor('pee-pad', { x: 420, z: 4 }); await pad.appear(300);
  await hand.move(cam.x - 220, { dur: 600, anim: '', face: false }); hand.remove();
  await gDrag({ who: pup, to: { x: 420, y: GROUND }, text: T('g.pad'), axis: 'x' });
  pup.pose(PUP + 'sit'); sparkle(420, 450); audio.chime(); pup.say('sparkle');
  letter(T('c1.first'), 420, 360, { size: 28 });
  await sleep(700);
  await olgaQ('Она пахнет шерстяным носочком', '14.12.2021');
  await toyo(T('c1.sock'));
  await page(P['p-pad']);
  audio.stopAll(); chapterDone(1);
}

/* ============ CHAPTER 2 ============ */
async function ch2() {
  await seal({ n: 2, title: 'Такояки', stamp: 'Такояки', years: 'декабрь 2021 — январь 2022', sub: T('seal.c2') });
  await cut({ date: '17 декабря 2021', place: T('tc.c2') }, async () => { scene({ bg: 'home' }); await camCenter(420, 0); });
  audio.ambient('room');
  const pup = actor(PUP + 'stand', { x: 400, z: 9 }); setIdle(pup, puppyIdle);
  // moment 1: GIANT hands, GIANT sweater
  const sw = actor('sweater-giant', { x: 400, y: -20, z: 12, scale: .95 });
  await sw.move(400, { y: 230, dur: 1600, anim: '', face: false, ease: 'cubic-bezier(.3,.8,.4,1)' });
  audio.sfx('fabric'); pup.say('!?', { ms: 2200 });
  await toyo(T('c2.sweater'));
  let shown = 0;
  await gHold({ at: pup, ms: 2200, text: T('g.scream'),
    onStart: () => { pup.add('shake'); audio.scream(); },
    onStop: () => pup.rm('shake'),
    onProgress: (p, down) => {
      sw.place(400, 230 + p * (GROUND - 30 - 230)); if (p > .82 && !pup.name.endsWith('scream')) { pup.pose(PUP + 'scream'); audio.sfx('fabric'); }
      if (down && p > shown + .2) { shown = p; letter('А-А-А!', pup.x + (Math.random() * 90 - 45), pup.y - 150 - p * 70, { size: 26 + p * 34 }); audio.scream(); }
    } });
  sw.remove(); pup.rm('shake'); pup.pose(PUP + 'sweater');
  audio.sfx('fabric');
  await G.manga({ layout: '4', panels: [
    { bg: 'lines', items: [I('sweater-giant', 50, 112, 108), SFX(T('c2.sfx.tug'), 50, 6, 12)] },
    { bg: 'burst', shake: true, sound: 'impact', items: [F('pup-scream'), SFX('А-А-А!!', 50, 4, 16)] },
    { bg: 'night', items: [I('neighbor-window', 50, 96, 80), QT('Все соседи, наверное, думают, что мы тут собаку убиваем…', 'Оля · 17.12.2021', 50, 2, { w: 94 })] },
    { bg: 'tone', items: [F('pup-betrayed'), QT('Смотрит как на предателя!', 'Оля', 50, 4, { w: 80 })] },
  ] });
  await page(P['p-sweater']);

  // moment 2: three hours alone → «Подделка!»
  pup.pose(PUP + 'stand');
  const legs = actor('olga-stand', { x: 260, z: 8, scale: .84 }); await legs.appear(300);
  await legs.move(-120, { dur: 1100 }); legs.remove(); audio.sfx('door');
  await toyo(T('c2.alone'));
  await walk(pup, 200, { speed: 140 }); pup.pose(PUP + 'sad');
  await G.timecard({ date: T('tc.3h'), place: T('tc.3h.place'), icon: G.CLOCK });
  audio.sfx('door');
  const legs2 = actor('olga-happy', { x: -80, z: 8, scale: .84 }); await legs2.move(125, { dur: 1000 });
  pup.pose(PUP + 'greet'); pup.add('wag'); pup.say('!');
  await gTap({ at: pup, times: 8, text: T('g.joy'), onTap: async () => { pup.hop(); audio.yip(); pup.say('♥', { ms: 900, dx: Math.random() * 40 - 20 }); } });
  pup.rm('wag');
  await G.manga({ layout: '2v', panels: [
    { bg: 'pink', items: [F('pup-happy'), SFX(T('c2.sfx.yay'), 26, 8, 15)] },
    { bg: 'white', sound: 'stamp', items: [I('toyoka-puppy-greet', 34, 100, 85), TXT('ПОДДЕЛКА', 'stamp', 36, 32, { cls: 'slam', rot: -14 }), QT('Поломалась моя сиба-ину… Подделка! Давайте мне нормальную сиба-ину!', 'Оля · 17.12.2021', 70, 6, { w: 58 })] },
  ] });
  await page(P['p-poddelka']);
  await legs2.move(-120, { dur: 900 }); legs2.remove();

  // link: the feeder (dream cloud → reality)
  pup.pose(PUP + 'stand');
  await camCenter(470, 600);
  const fh = await G.handIn('olga-hand', 540, GROUND - 40, { stay: true });
  const feeder = actor('feeder', { x: 560, z: 6 }); await feeder.appear(300);
  await fh.move(cam.x - 220, { dur: 600, anim: '', face: false }); fh.remove();
  await walk(pup, 470, { speed: 160, back: PUP + 'sit' });
  audio.voice();
  await say('Кормушка', 'Тоёка, иди бегом есть!', { quote: true, tag: 'кормушка голосом Оли · цитата', src: '22.12.2021' });
  const c = G.cloud(pup, { kind: 'dream', items: [I('kibble-rain', 50, 100, 100), DOG(T('c2.feed.dream'), 50, 6, { w: 80, cls: 'noname' })] });
  await G.waitTap();
  await c.close();
  pup.add('tilt'); pup.say('?', { ms: 2000 });
  await toyo(T('c2.feed.real'));
  pup.rm('tilt'); feeder.fade(false, 500).then(() => feeder.remove());

  // link: Acana vs Ева's bowl
  const ah = await G.handIn('olga-hand', 330, GROUND - 30, { stay: true });
  const acana = actor('bowl-acana', { x: 340, z: 6 }); await acana.appear(300);
  await ah.move(cam.x - 220, { dur: 600, anim: '', face: false }); ah.remove();
  const eva = actor('eva', { x: 900, z: 7, flip: true });
  await eva.move(690, { speed: 60 });
  const evaBowl = actor('bowl-eva', { x: 640, z: 6 }); await evaBowl.appear(300);
  await walk(pup, 380, { speed: 160 }); audio.sfx('dog-sniff'); pup.say('…');
  await toyo(T('c2.acana'));
  await walk(pup, 590, { speed: 180 });
  eva.say('💢'); audio.sfx('dog-growl', { vol: .4, rate: 1.6 }); await sleep(600);
  await eva.move(900, { speed: 70 }); eva.remove();
  audio.munch(); letter(T('c2.crunch'), 630, 420, { size: 26 });
  await toyo(T('c2.eva'));
  [acana, evaBowl].forEach(a => a.fade(false, 400).then(() => a.remove()));

  // «Такояки»
  await G.manga({ layout: '2v', panels: [
    { bg: 'pink', items: [I('toyoka-puppy-curl', 50, 90, 60), CAP(T('c2.tako.cap'), 50, 4, { w: 90 })] },
    { bg: 'cream', items: [I('takoyaki', 50, 90, 60), CAP('Такояки', 50, 6)] },
  ] });
  await page(P['p-takoyaki']);
  audio.stopAll(); chapterDone(2);
}

/* ============ CHAPTER 3 ============ */
async function ch3() {
  await seal({ n: 3, title: 'Самурай', stamp: 'Самурай', years: '2022', sub: T('seal.c3') });
  await cut({ date: 'апрель 2022', place: T('tc.c3a') }, async () => { scene({ bg: 'home-wallpaper' }); await camCenter(420, 0); });
  audio.ambient('room');
  const dog = actor(AD + 'stand', { x: 540, z: 9, scale: .9 }); setIdle(dog, adultIdle);
  const legs = actor('olga-stand', { x: 305, z: 8, scale: .84 });
  const dad3 = actor('songgeun', { x: 220, z: 7, scale: .84 });
  await toyo(T('c3.leave'));
  await Promise.all([
    legs.move(-120, { dur: 1100 }).then(() => legs.remove()),
    dad3.move(-180, { dur: 1150 }).then(() => dad3.remove()),
  ]); audio.sfx('door'); await sleep(400); audio.sfx('car-door');
  dog.pose(AD + 'sad'); await sleep(900);
  await toyo(T('c3.alone'));
  dog.pose(AD + 'stand'); dog.say('sparkle'); await sleep(500);
  await toyo(T('c3.idea'));
  await walk(dog, 480, { speed: 160 }); dog.flip(true);
  const wall = { x: 380, y: 380 };
  await gSwipe({ dir: 'down', times: 3, at: wall, text: T('g.scratch'), onSwipe: async i => {
    audio.sfx(i < 2 ? 'scratch' : 'paper-tear'); dog.add('shake');
    addLayer('scratch-' + (i + 1), 2 + i); dust(wall.x, 500, 600);
    letter(i < 2 ? 'шкрт!' : 'ХРРРЯСЬ!', wall.x + 20, 320 - i * 20, { size: 28 + i * 6 });
    await sleep(450); dog.rm('shake');
  } });
  dog.flip(false); dog.say('sparkle');
  await sleep(600);
  audio.sfx('door');
  const legs2 = actor('olga-scold', { x: -80, z: 8, scale: .84 }); await legs2.move(210, { dur: 1000 });
  legs2.say('💢', { ms: 2000 });
  dog.say('sweat', { ms: 2500 });
  await G.manga({ layout: '2v', panels: [
    { bg: 'tone', items: [I('wallpaper-torn', 30, 100, 92), QT('Обои… отомстил, козёл!', 'Оля · 11.04.2022', 66, 18, { w: 60 })] },
    { bg: 'sky', items: [F('toyo-innocent', { x: 60 }), SFX('~♪', 20, 20, 15)] },
  ] });
  await page(P['p-wallpaper']);

  // the creek: slow, close up
  await cut({ date: 'июнь 2022', place: T('tc.c3b') }, async () => { scene({ bg: 'dacha' }); await camCenter(1560, 0); });
  audio.ambient('day');
  const d2 = actor(AD + 'walk', { x: 1300, z: 9, scale: .9 }); setIdle(d2, adultIdle);
  await d2.enter('left', 1500, { speed: 110 }); d2.pose(AD + 'stand');
  audio.sfx('dog-sniff'); d2.say('?'); await sleep(900);
  d2.pose(AD + 'sneak'); await d2.move(1545, { dur: 1200 });
  await G.manga({ layout: '3v', panels: [
    { bg: 'sky', items: [I('toyoka-adult-sneak', 40, 96, 80), SFX('плюх', 80, 40, 14)] },
    { bg: 'speed', shake: true, items: [F('toyo-shocked', { x: 34, h: 130, y: 120 }), SFX('МОКРО?!', 70, 22, 16)] },
    { bg: 'lines', items: [I('toyoka-adult-jump', 50, 100, 90, { flip: true }), SFX(T('c3.sfx.nope'), 70, 8, 13)] },
  ] });
  d2.pose(AD + 'shake'); d2.add('shake'); audio.sfx('dog-pant', { vol: .5 });
  await d2.move(1440, { dur: 500, face: false, anim: '' }); d2.rm('shake'); d2.pose(AD + 'stand');
  await olgaQ('Городской парень… намочил лапы, чуть не помер со страху', '23.06.2022');
  await page(P['p-creek']);

  // first night on the mountain: lettuce, digging, the boulder
  await cut({ date: '27 августа 2022', place: T('tc.c3c') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-2022'] }); await camCenter(620, 0);
  });
  audio.ambient('day');
  const d3 = actor(AD + 'walk', { x: 300, z: 9, scale: .9 }); setIdle(d3, adultIdle);
  await d3.enter('left', 430, { speed: 140 }); d3.pose(AD + 'stand');
  audio.sfx('dog-sniff'); d3.say('?'); await sleep(500);
  await G.roam({
    dog: d3, bounds: [110, 1680],
    platforms: [{ x1: 815, x2: 1005, y: 432, onLand: (d, ctx) => { d.say('zzz', { ms: 1600 }); ctx.toast('Ого… самый удобный камень в мире!'); } }],
    goalText: 'Изучи первую дачу · найди и раскопай грядку с салатом',
    hotspots: [
      { id: 'tent', x: 300, label: 'Палатка', markerY: 400, onUse: async (d, ctx) => {
        audio.sfx('dog-sniff'); d.say('?'); ctx.toast('В палатке сухо, но снаружи интереснее!'); await sleep(500);
      } },
      { id: 'rock', x: 910, label: 'Камень Акелы', markerY: 245, onUse: async (d, ctx) => {
        await d.move(910, { y: 432, dur: 420, anim: '' }); d.pose(AD + 'lie'); d.say('zzz', { ms: 1800 });
        ctx.toast('Зачем кровать, когда есть такой камушек!'); await sleep(700);
        await d.move(910, { y: GROUND, dur: 350, anim: '' });
      } },
      { id: 'pond', x: 1630, label: 'Прудик', markerY: 410, onUse: async (d, ctx) => {
        audio.sfx('dog-sniff'); d.hop(); d.say('!?');
        ctx.toast('Мокро!! Не-не, я городской парень!'); await sleep(550);
      } },
      { id: 'lettuce', x: 520, label: 'Раскопать салат ▸', markerY: 390, action: 'dig', goal: true, onUse: async d => {
        d.say('!'); await sleep(200);
      } },
    ],
  });
  await toyo(T('c3.salad'));
  await digFor(d3, 2200);
  d3.pose(AD + 'eat'); audio.munch(); letter(T('c3.chew'), 520, 380, { size: 26 }); await sleep(900);
  await olgaQ('Тоёка спал в палатке из-за дождя и сожрал весь мой салат… всё перекопал', '27.08.2022');
  d3.pose(AD + 'walk'); camCenter(860, 1400); await d3.move(905, { y: 432, dur: 1500 });
  d3.pose(AD + 'lie'); d3.say('zzz', { ms: 3000 });
  await olgaQ('Зачем кровать этой собаке — самый удобный камень в мире, дрыхнет!', '27.08.2022');
  await page(P['p-rock']);

  // September: the doghouse he refused — until the rain
  await cut({ date: 'сентябрь 2022', place: T('tc.c3d') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-2022'] }); await camCenter(720, 0);
  });
  audio.ambient('day');
  const d4 = actor(AD + 'stand', { x: 820, z: 9, scale: .9 }); setIdle(d4, adultIdle);
  const dh = actor('doghouse-2022', { x: 640, z: 6 });
  await G.carryIn(dh, { x: 640, y: GROUND });
  d4.flip(true); d4.say('?');
  const c = G.cloud(d4, { kind: 'thought', items: [I('doghouse-2022', 35, 95, 70), DOG(T('c3.box'), 68, 12, { w: 56, cls: 'noname' })] });
  await G.waitTap(); await c.close();
  d4.flip(false); await walk(d4, 900, { speed: 120 }); d4.pose(AD + 'sit'); d4.flip(true);
  await toyo(T('c3.nope'));
  setTint('rain'); rain(true); audio.ambient('rain');
  await sleep(1200);
  d4.pose(AD + 'stand'); d4.add('shake'); d4.say('sweat', { ms: 3000 }); audio.sfx('dog-whine', { vol: .6 });
  await sleep(900); d4.rm('shake');
  await gDrag({ who: d4, to: { x: 640, y: GROUND }, text: T('g.doghouse'), axis: 'x' });
  d4.el.style.zIndex = 4; await d4.fade(false, 400);
  const peek = actor(AD + 'peek', { x: 634, y: 500, z: 7, scale: .7 }); await peek.appear(400);
  await toyo(T('c3.inside'));
  await olgaQ('То было не затащишь, теперь не вытащишь', '28.09.2022');
  await page(P['p-doghouse']);
  // back to that night
  rain(false); night(true); audio.ambient('fire');
  actor('campfire', { x: 1060, z: 6, scale: .8 });
  const dn = actor('dancers', { x: 940, z: 7, scale: .55 }); await dn.enter('right', 940, { speed: 160 }); dn.add('walking');
  await camCenter(820, 1200);
  peek.say('…', { ms: 3000 });
  await toyo(T('c3.callback'));
  audio.stopAll(); chapterDone(3);
}

/* ============ CHAPTER 4 — the heart ============ */
async function ch4() {
  await seal({ n: 4, title: 'Совсем деревенская собачка', stamp: 'Деревенская', years: 'июль 2023 — лето 2024', sub: T('seal.c4') });

  // 1. the narrow car
  let rolling = true;
  await cut({ date: '19 июля 2023', place: T('tc.c4a') }, async () => {
    scene({ bg: null, width: 430, zoom: 1, sky: '#efe4d2' });
    const out1 = addLayer('car-outside', 0, { x: 0 }), out2 = addLayer('car-outside', 0, { x: 1600 });
    let ox = 0;
    (function roll() { if (!rolling) return; ox -= 4; if (ox <= -1600) ox = 0; out1.style.transform = out2.style.transform = `translateX(${ox}px)`; requestAnimationFrame(roll); })();
    addLayer('car', 2);
    await frameWidth(64, 0); await camCenter(215, 0);
  });
  audio.ambient('car');
  const dog = actor(AD + 'sit', { x: 215, y: 470, z: 5, scale: .9 }); setIdle(dog, adultIdle);
  dog.add('green'); dog.add('shake'); dog.say('sick', { ms: 0 });
  await olgaQ('Опять его укачивает…', '19.07.2023');
  const win = actor(AD + 'window', { x: 215, y: 385, z: 6, scale: .95 }); win.el.style.opacity = 0;
  await gTap({ at: { x: 215, y: 230 }, times: 3, text: T('g.window'), onTap: async i => {
    G.$('#world .emote')?.remove();
    dog.el.style.opacity = 0; win.el.style.opacity = 1; win.add('wind'); audio.swish(); letter('ф-ф-ф', 320, 190, { size: 26 });
    await sleep(i < 2 ? 900 : 1600);
    if (i < 2) { win.el.style.opacity = 0; dog.el.style.opacity = 1; }
  } });
  dog.rm('green'); dog.rm('shake');
  await toyo(T('c4.wind'));
  await G.manga({ layout: 'splash', panels: [
    { bg: 'tone', items: [I('car', 50, 112, 120), TXT('ЦЕНЗУРА', 'censor', 50, 66, { rot: -4 }), DOG(T('c4.seat'), 50, 6, { w: 88 })] },
  ] });
  await page(P['p-car']);
  rolling = false;

  // 2. arrival: the wide dacha, and the fence built for him
  await cut(null, async () => {
    scene({ bg: 'dacha', zoom: 1.3 }); await frameWidth(100, 0); await camCenter(260, 0);
  });
  audio.ambient('day');
  const car = actor('car-side', { x: 160, z: 7 });
  audio.sfx('car-door'); await sleep(500);
  const d = actor(AD + 'jump', { x: 230, y: GROUND - 60, z: 9 }); setIdle(d, adultIdle);
  await d.move(330, { y: GROUND, dur: 500, anim: '' }); d.pose(AD + 'stand'); d.say('!');
  await zoomTo(.7, 2200, 700);
  await toyo(T('c4.arrive'));
  await G.manga({ layout: '4', panels: [
    { bg: 'cream', items: [I('mesh-roll', 34, 96, 50), I('post', 74, 98, 86), CAP(T('c4.fence1'), 50, 4, { w: 92 })] },
    { bg: 'lines', sound: 'hammer', items: [I('post', 66, 100, 92), I('hand-hammer', 36, 62, 50), SFX('ТУК-ТУК', 50, 6, 15)] },
    { bg: 'sky', items: [I('dacha', 50, 104, 104), I('dacha-netting', 50, 104, 104)] },
    { bg: 'pink', items: [F('toyo-love', { x: 30, h: 80, y: 102 }), QT('По факту вот эта сетка у нас сделана была исключительно из-за Тоёки… мне жалко его было привязывать', 'Оля · 19.07.2023', 62, 4, { w: 74 })] },
  ] });
  car.fade(false, 600).then(() => car.remove());
  await fadeLayer('dacha-netting', true, 1400, 2);
  await zoomTo(1.0, 900, 520);
  const hens4 = [actor('hen-black', { x: 1520, z: 6 }), actor('hen-brown', { x: 1600, z: 6 })];
  audio.tune('run');
  await G.roam({
    dog: d, bounds: [110, 1680],
    platforms: [{ x1: 815, x2: 1005, y: 432, onLand: (dog, ctx) => { dog.say('♥', { ms: 1600 }); ctx.toast('Видно всю гору — раздолье!'); } }],
    goalText: 'Бегай на воле без привязи! Осмотри дачу и проверь сетку',
    hotspots: [
      { id: 'beds4', x: 430, label: 'Грядки', markerY: 400, action: 'dig', onUse: async (dog, ctx) => {
        dog.pose(AD + 'dig'); audio.sfx('dog-dig', { vol: .7 }); dust(dog.x, dog.y - 10, 800);
        ctx.toast('Копать можно где угодно!'); await sleep(750);
      } },
      { id: 'coop4', x: 1550, label: 'Курочки', markerY: 385, onUse: async (dog, ctx) => {
        hens4.forEach(h => h.hop()); audio.sfx('hen-cluck', { vol: .6 }); dog.say('♥');
        ctx.toast('Теперь живу с курочками и охраняю их!'); await sleep(600);
      } },
      { id: 'net4', x: 1220, label: 'Проверить сетку ▸', markerY: 370, goal: true, onUse: async (dog, ctx) => {
        audio.sfx('dog-sniff'); dog.say('♥', { ms: 1200 });
        ctx.toast('Ни одной дырочки… пока что.'); await sleep(500);
      } },
    ],
    onBark: async (dog, near, ctx) => {
      if (dog.x > 1300) { hens4.forEach(h => h.hop()); audio.sfx('hen-squawk', { vol: .5 }); ctx.toast('Куры в рассыпную!'); }
      await sleep(360);
    },
  });
  audio.tune(null); hens4.forEach(h => h.remove()); d.pose(AD + 'proud');
  await page(P['p-net']);
  await page(P['p-village']);

  // 3. night: the raccoon is SEEN before the fight
  await zoomTo(.85, 900, 1150);
  night(true); audio.ambient('night');
  d.pose(AD + 'sit'); d.place(1000, GROUND); d.flip(false); await camCenter(1150, 500);
  const ey = G.eyes(1340, 470);
  await sleep(1200);
  const rac = actor('raccoon', { x: 1400, z: 8, flip: true }); await rac.appear(600);
  await rac.move(1340, { dur: 900 });
  d.say('!'); audio.growl();
  d.pose(AD + 'charge');
  await gHold({ at: { x: 1300, y: 450 }, ms: 1300, text: T('g.charge'), onStart: () => audio.growl() });
  ey.remove();
  await d.move(1260, { dur: 400, anim: 'running' });
  await G.manga({ layout: '4', panels: [
    { bg: 'night', items: [F('raccoon-hiss'), SFX('ШШШ!', 74, 8, 14, { cls: 'dark' })] },
    { bg: 'burst', shake: true, sound: 'animal-scuffle', items: [I('fight-cloud', 50, 96, 90, { cls: 'shake' }), SFX('А-А-А!', 26, 6, 13), SFX('И-И-И!', 74, 70, 13)] },
    { bg: 'night', items: [F('olga-scold-face', { x: 26, h: 86, y: 100 }), QT('…на трясущихся ногах просто вышла и пошла их разнимать', 'Оля · 28.07.2023', 66, 12, { w: 62 })] },
    { bg: 'sky', items: [I('raccoon', 70, 96, 50), F('toyo-smug', { x: 28, h: 80, y: 104 })] },
  ] });
  rac.flip(false); await rac.move(1900, { dur: 900, anim: 'running' }); rac.remove();
  d.pose(AD + 'proud');
  await page(P['p-raccoon']);

  // 4. dawn fog: Хатико on the boulder
  night(false, 'fog'); audio.ambient('wind');
  d.place(905, 432); d.pose(AD + 'sit'); await camCenter(905, 2600, 'ease-in-out');
  await olgaQ('Что там так романтично сидишь, как Хатико в тумане? Счастье ему здесь, конечно, раздолье!', '01.08.2023');
  await page(P['p-hachiko']);

  // 5. October: bread, half eaten, half buried — all shown
  await cut({ date: '31 октября 2023', place: T('tc.c4b') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-netting', 'dacha-autumn'] }); await camCenter(560, 0);
  });
  audio.ambient('day');
  const b = actor(AD + 'stand', { x: 420, z: 9 }); setIdle(b, adultIdle);
  const bh = await G.handIn('olga-hand', 600, GROUND - 30, { stay: true });
  const meat = actor('meat', { x: 560, z: 7 }), bread = actor('bread', { x: 700, z: 7 });
  await Promise.all([meat.appear(300), bread.appear(300)]);
  await bh.move(cam.x - 220, { dur: 600, anim: '', face: false }); bh.remove();
  await toyo(T('c4.choice'));
  const pick = await gChoose({ options: [meat, bread], text: T('g.choose') });
  if (pick === 0) { await walk(b, 500); audio.sfx('dog-sniff'); b.say('…'); await toyo(T('c4.meat')); }
  await walk(b, 650);
  b.pose(AD + 'eat');
  for (let i = 0; i < 3; i++) { audio.munch(); await sleep(450); }
  bread.pose('bread-half'); letter(T('c4.half'), 700, 380, { size: 24 });
  await sleep(500);
  bread.remove(); b.pose(AD + 'carry'); b.flip(true);
  await b.move(400, { dur: 1300, anim: 'walking' });
  b.flip(false); await digFor(b, 2000);
  const hole = actor('dug-hole', { x: 360, z: 6 }); await hole.appear(200);
  const bhalf = actor('bread-half', { x: 360, y: GROUND - 4, z: 7, scale: .8 }); b.pose(AD + 'stand');
  await sleep(500);
  await digFor(b, 1200); bhalf.remove();
  b.hop(); b.pose(AD + 'proud'); b.say('sparkle');
  await toyo(T('c4.buried'));
  await page(P['p-bread']);

  // 6. winter: snow, the jump to the far side, the chewed mesh
  await cut({ date: 'зима 2023–2024', place: T('tc.c4c') }, async () => {
    scene({ bg: 'dacha' }); addLayer('dacha-netting', 3); addLayer('dacha-snow', 4); await camCenter(600, 0);
  });
  snowfall(true); audio.ambient('wind');
  const w = actor(AD + 'lie', { x: 560, z: 10 }); setIdle(w, adultIdle);
  w.say('♥', { ms: 1500 });
  await olgaQ('Он как лайка, они холода не боятся, в снегу могут спать без проблем', '23.12.2023');
  await toyo(T('c4.snowboy'));
  w.pose(AD + 'run'); await w.move(640, { dur: 400 });
  w.pose(AD + 'jump'); audio.swish();
  await w.move(720, { y: 380, dur: 380, anim: '', ease: 'ease-out' });
  w.el.style.zIndex = 2; // now behind the netting
  await w.move(790, { y: 470, dur: 380, anim: '', ease: 'ease-in' });
  w.pose(AD + 'walk'); letter(T('c4.other'), 800, 330, { size: 26 });
  await w.move(980, { y: 470, dur: 1600 });
  await olgaQ('Он через верх перепрыгивает и всё… вот скотобаза!', '27.01.2024');
  await G.manga({ layout: 'splash', panels: [
    { bg: 'speed', shake: true, items: [F('toyo-determined', { h: 96 }), SFX('ХРУМ-ХРУМ', 50, 8, 16)] },
  ] });
  snowfall(false);
  await page(P['p-exile']);

  // 7. the hot apartment (with a transition)
  await G.iris(false, { x: 50, y: 70 });
  await G.fadeOut(0);
  await G.timecard({ date: 'февраль 2024', place: T('tc.c4d') });
  await G.manga({ layout: 'splash', panels: [{ bg: 'sky', items: [I('car-trip', 50, 100, 100), F('toyo-sad', { x: 80, h: 46, y: 100 }), DOG(T('c4.carback'), 40, 6, { w: 70 })] }] });
  scene({ bg: 'apartment', zoom: 1 });
  await camCenter(215, 0);
  frameEl.style.clipPath = frameEl.style.webkitClipPath = '';
  audio.ambient('room');
  const a = actor(AD + 'stand', { x: 215, z: 9 }); setIdle(a, adultIdle);
  await G.fadeIn(700);
  await frameWidth(74, 2600, true);
  setTint('warm');
  const temp = letter('+26°', 330, 120, { size: 30, rot: 0, stay: true });
  await sleep(600); a.pose(AD + 'pant'); a.say('sweat', { ms: 2500 }); audio.sfx('dog-pant', { vol: .6 });
  await toyo(T('c4.hot'));
  const lookUp = async () => {
    a.flip(false); a.pose(AD + 'nose'); await a.move(215, { dur: 500 });
    const mc = G.cloud(a, { kind: 'memory', items: [I('dacha', 50, 104, 104), I('dacha-snow', 50, 104, 104)] });
    await G.waitTap(); await mc.close(); a.pose(AD + 'pant');
  };
  await gTapAll({ text: T('g.sniff'), targets: [
    { x: 290, y: 540, r: 50, onTap: async () => { await walk(a, 280); a.say('sweat'); letter(T('c4.floor'), 280, 420, { size: 24 }); await sleep(800); await lookUp(); } },
    { x: 95, y: 520, r: 45, onTap: async () => { await walk(a, 140); a.say('?'); letter(T('c4.water'), 140, 400, { size: 24 }); await sleep(800); await lookUp(); } },
    { x: 215, y: 200, r: 60, onTap: async () => { await lookUp(); } },
  ] });
  await camCenter(215, 400); a.place(215, GROUND); a.flip(false); a.pose(AD + 'pant');
  const hb = actor('hanbok-hands', { x: 215, y: -20, z: 12, scale: .8 });
  await hb.move(215, { y: GROUND - 60, dur: 1400, anim: '', face: false });
  audio.sfx('fabric'); a.pose(AD + 'hanbok');
  await hb.move(215, { y: -60, dur: 800, anim: '', face: false }); hb.remove();
  a.say('!?');
  await gSwipe({ dir: 'any', times: 3, at: a, text: T('g.hanbok'), onSwipe: async i => { a.add('shake'); audio.sfx('fabric'); await sleep(450); a.rm('shake'); letter(i < 2 ? T('c4.stuck') : T('c4.giveup'), 215 + (i - 1) * 40, 300, { size: 24 }); } });
  temp.remove();
  await G.manga({ layout: '3t', panels: [
    { bg: 'tone', items: [F('toyo-teary'), DOG(T('c4.teary'), 50, 4, { w: 88 })] },
    { bg: 'sepia', items: [I('dacha', 50, 104, 104), I('dacha-snow', 50, 104, 104)] },
    { bg: 'white', items: [QT('Отвезите меня взад, мне здесь хреново, я тут сдохну! Мало того что жарко, так ещё одевают всякое!', 'Оля · за Тоёку · 04.03.2024', 50, 6, { w: 94 })] },
  ] });
  await page(P['p-vzad']);

  // 8. summer 2024: the gate closes behind him, the widest run
  await G.fadeOut(500);
  await frameWidth(100, 0, false); setTint('');
  await G.timecard({ date: 'лето 2024', place: T('tc.c4e') });
  scene({ bg: 'dacha', layers: ['dacha-metal-nogate'], zoom: 1.15 }); await camCenter(230, 0);
  const gate = actor('gate-open', { x: 150, z: 8 });
  await G.fadeIn(600);
  audio.ambient('day');
  await G.manga({ layout: '2v', panels: [
    { bg: 'lines', sound: 'hammer', items: [I('post', 60, 100, 90), I('hand-hammer', 34, 60, 46), SFX('ТУК!', 50, 6, 13)] },
    { bg: 'cream', items: [I('mesh-roll', 50, 90, 50), CAP(T('c4.metal'), 50, 4, { w: 92 })] },
  ] });
  const h = actor(AD + 'walk', { x: -40, z: 9 }); setIdle(h, adultIdle);
  await h.move(300, { speed: 140 }); h.pose(AD + 'stand');
  audio.sfx('metal-clang'); gate.pose('gate-closed'); letter(T('c4.clack'), 150, 360, { size: 24 });
  const clasp = actor('clasp', { x: 270, y: GROUND - 95, z: 13 });
  const hand = await G.handIn('olga-hand', 200, GROUND - 90, { stay: true });
  await clasp.move(270, { y: GROUND + 6, dur: 400, anim: '' }); audio.sfx('fence-rattle', { vol: .4 });
  await hand.move(cam.x - 220, { dur: 600, anim: '', face: false }); hand.remove(); clasp.remove();
  await toyo(T('c4.free'));
  await gSwipe({ dir: 'right', at: h, text: T('g.run') });
  audio.tune('run');
  await zoomTo(.9, 600, h.x);
  const words = [T('c4.w1'), T('c4.w2'), '♥', T('c4.w3')];
  let wi = 0; const wt = setInterval(() => { letter(words[wi++ % words.length], h.x + 120, 300 + Math.random() * 80, { size: 34 }); }, 900);
  await follow(h, 1650, { speed: 520 });
  h.flip(true); await follow(h, 905, { speed: 520 });
  clearInterval(wt);
  h.pose(AD + 'walk'); await h.move(905, { y: 432, dur: 400 }); h.pose(AD + 'lie');
  await zoomTo(.62, 2400, 905);
  audio.tune(null); audio.chime();
  await page(P['p-home']);
  audio.stopAll(); chapterDone(4);
}

/* ============ CHAPTER 5 ============ */
async function ch5() {
  await seal({ n: 5, title: 'Акела', stamp: 'Акела', years: 'июль — ноябрь 2024', sub: T('seal.c5') });
  await cut({ date: 'сентябрь 2024', place: T('tc.c5a') }, async () => { scene({ bg: 'dacha', layers: ['dacha-metal'] }); await camCenter(600, 0); });
  audio.ambient('day');
  const d = actor(AD + 'pant', { x: 560, z: 9 }); setIdle(d, adultIdle);
  letter('+35°', 420, 140, { size: 34, rot: 0 });
  await toyo(T('c5.heat'));
  const bh = await G.handIn('olga-hand', 640, GROUND - 30, { stay: true });
  const bones = actor('bones', { x: 660, z: 8 }); await bones.appear(300); sparkle(660, 480, 4);
  await bh.move(cam.x - 220, { dur: 600, anim: '', face: false }); bh.remove();
  await walk(d, 610); d.pose(AD + 'eat');
  for (let i = 0; i < 2; i++) { audio.munch(); await sleep(500); }
  const ic = G.cloud(d, { kind: 'dream', items: [I('ice-cream', 50, 100, 90), DOG(T('c5.icecream'), 50, 4, { w: 70, cls: 'noname' })] });
  await olgaQ('Летом я ему даю прямо такие замороженные кости, и он их с удовольствием как мороженку ест', '06.09.2024');
  await ic.close(); bones.remove(); d.pose(AD + 'stand');

  // patrol the summer dacha before the Jindo challenger arrives at the gate
  await G.roam({
    dog: d, bounds: [160, 1660],
    platforms: [{ x1: 815, x2: 1005, y: 432, onLand: (dog, ctx) => { dog.say('sparkle'); ctx.toast('Вожак стаи осматривает владения.'); } }],
    goalText: 'Обойди участок и проверь ворота — там кто-то идёт!',
    hotspots: [
      { id: 'porch5', x: 1320, label: 'Веранда', markerY: 365, onUse: async (dog, ctx) => {
        audio.sfx('dog-sniff'); dog.say('?'); ctx.toast('На веранде прохладненько.'); await sleep(450);
      } },
      { id: 'gate5', x: 250, label: 'Проверить ворота ▸', markerY: 370, goal: true, onUse: async dog => {
        dog.flip(true); dog.say('!'); await sleep(200);
      } },
    ],
  });

  // «challenger approaching»: the Jindo
  await camCenter(540, 600);
  await walk(d, Math.min(cam.x + viewW() - 140, 920), { speed: 240 }); d.flip(true);
  const jindo = actor('jindo', { x: cam.x - 160, z: 8 }); jindo.add('silhouette');
  await jindo.move(cam.x + 120, { dur: 1400 });
  d.flip(true); d.say('!'); audio.sfx('taiko');
  await G.manga({ layout: '3t', panels: [
    { bg: 'dark', items: [I('jindo', 50, 100, 86, { filter: 'brightness(0)' }), SFX('!!', 80, 6, 18, { cls: 'dark' }), CAP(T('c5.shadow'), 50, 4, { w: 80 })] },
    { bg: 'speed', shake: true, sound: 'taiko', items: [F('jindo-menace'), CAP(T('c5.jindo'), 50, 4, { w: 90 })] },
    { bg: 'speedDark', items: [F('toyo-determined')] },
  ] });
  await G.manga({ layout: 'vs', panels: [
    { bg: 'red', sound: 'impact', items: [I('toyoka-adult-charge', 34, 60, 50), TXT('ТОЁКА', 'title', 74, 14)] },
    { bg: 'night', sound: 'taiko', items: [I('jindo', 64, 100, 46, { flip: true }), TXT('ЧИНДО', 'title', 26, 74), SFX('VS', 50, 30, 22)] },
  ] });
  jindo.rm('silhouette'); d.pose(AD + 'charge');
  let barks = 0;
  await gHold({ at: d, ms: 1600, text: T('g.jindo'), onProgress: (p, down) => { if (down && p > barks * .25) { barks++; audio.bark(); letter('ГАВ!', d.x - 60, d.y - 190, { size: 30 + p * 16 }); } } });
  await jindoFlee(jindo, d);
  await olgaQ('Раза в два больше, чем Тоёка… Он как волк себя ведёт', '26.11.2024');
  await page(P['p-jindo']);

  // night at the coop: eyes first
  night(true); audio.ambient('night');
  const hens = [actor('hen-black', { x: 1560, z: 6 }), actor('hen-brown', { x: 1630, z: 6 })];
  d.pose(AD + 'sit'); d.place(1250, GROUND); await camCenter(1450, 1000);
  const ey = G.eyes(1470, 470);
  hens.forEach(hh => hh.add('shake')); audio.sfx('hen-cluck', { vol: .5 });
  await gTap({ at: { x: 1470, y: 470 }, text: T('g.eyes'), radius: 70 });
  ey.remove(); d.pose(AD + 'charge'); audio.bark();
  await d.move(1430, { dur: 450, anim: 'running' }); d.el.style.opacity = 0;
  const fc = actor('fight-cloud', { x: 1470, z: 11, scale: .8 }); fc.add('shake'); audio.sfx('animal-scuffle');
  await sleep(1400); fc.remove(); d.el.style.opacity = 1; d.pose(AD + 'proud');
  const rd = actor('raccoon-dog', { x: 1510, z: 9 }); rd.move(1950, { dur: 800, anim: 'running' }).then(() => rd.remove());
  hens.forEach(hh => { hh.rm('shake'); hh.hop(); }); audio.sfx('hen-squawk', { vol: .5 });
  await olgaQ('Казалось бы, такая миленькая, хорошенькая сиба — и такая машина смерти!', '26.11.2024');
  await page(P['p-hunter']);
  hens.forEach(hh => hh.remove());

  // dawn: the wolf inside
  night(false, 'dawn'); audio.ambient('wind');
  d.place(905, 432); d.pose(AD + 'lie'); d.flip(false);
  const wolf = actor('wolf-shadow', { x: 940, y: 470, z: 7, scale: .9 }); wolf.el.style.opacity = 0;
  await camCenter(905, 1400);
  wolf.fade(true, 2400);
  await zoomTo(1.1, 2400, 905);
  letter('Акела', 905, 140, { size: 54, rot: -4, stay: true });
  await olgaQ('Гордость распирает, что у меня такой охотник вырос, охотник такой, охранник', '26.11.2024');
  await page(P['p-akela']);
  audio.stopAll(); chapterDone(5);
}

/* ============ CHAPTER 6 ============ */
async function ch6() {
  await seal({ n: 6, title: 'Таёшечкин', stamp: 'Таёшечкин', years: 'ноябрь 2024 — май 2025', sub: T('seal.c6') });
  await cut({ date: 'ноябрь 2024', place: T('tc.c6a') }, async () => { scene({ bg: 'home' }); await camCenter(420, 0); });
  audio.ambient('room');
  const pen = actor('playpen', { x: 420, z: 11 });
  const vp = actor('valera-puppy', { x: 416, y: GROUND - 40, z: 8 }); vp.add('wag');
  const sof6 = actor('sofia', { x: 265, z: 7, scale: .84 });
  const olga6 = actor('olga-happy', { x: 585, z: 7, scale: .84, flip: true });
  await olgaQ('Я сказала, что Тоёке не помешал бы друг на даче, потому что пёс он у нас очень общительный и постоянно убегает с участка… Да это же Валера!', '09.11.2024');
  await cut({ date: T('tc.c6b'), place: T('tc.c6b.place') }, async () => { scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-autumn'] }); await camCenter(560, 0); });
  audio.ambient('wind');
  const lone = actor(AD + 'sad', { x: 520, z: 9 }); setIdle(lone, adultIdle);
  await toyo(T('c6.lonely'));
  const dc = G.cloud(lone, { kind: 'dream', items: [I('dream-brother', 34, 100, 90, { cls: 'float' }), I('toyoka-adult-run', 74, 100, 62)] });
  await toyo(T('c6.dream'));
  await dc.close();

  // the meeting: «challenger approaching»
  await cut({ date: '8 апреля 2025', place: T('tc.c6c') }, async () => { scene({ bg: 'dacha', layers: ['dacha-metal-nogate'] }); await camCenter(330, 0); });
  audio.ambient('day');
  const gate = actor('gate-closed', { x: 150, z: 8 });
  const d = actor(AD + 'stand', { x: 470, z: 9 }); setIdle(d, adultIdle);
  const car = actor('car-side', { x: -200, z: 6 }); await car.move(40, { dur: 1300, anim: '' });
  audio.sfx('car-door'); d.say('!'); d.flip(true);
  await G.manga({ layout: '4z', panels: [
    { bg: 'lines', sound: 'car-door', items: [I('car-side', 50, 96, 70), SFX('ХЛОП', 72, 8, 16)] },
    { bg: 'dark', items: [I('valera-puppy-scared', 50, 96, 46, { filter: 'brightness(0)', cls: 'shake' }), SFX('…', 50, 8, 16, { cls: 'dark' })] },
    { bg: 'pink', items: [F('valera-scared'), CAP(T('c6.shampoo'), 50, 4, { w: 92 })] },
    { bg: 'speed', shake: true, items: [F('toyo-shocked', { x: 34, h: 96 }), DOG(T('c6.this'), 70, 8, { w: 58 })] },
  ] });
  const v = actor('valera-puppy-scared', { x: 300, z: 12 });
  await G.carryIn(v, { x: 300, y: GROUND + 6 });
  v.add('shake');
  d.pose(AD + 'charge'); d.say('💢'); audio.growl(); letter('Р-р-р', 400, 340, { size: 32 });
  await toyo(T('c6.mine'));
  gate.pose('gate-open'); audio.sfx('metal-clang', { vol: .6 });
  await gDrag({ who: d, to: { x: 120, y: GROUND }, text: T('g.gate'), axis: 'x' });
  await camCenter(150, 700);
  v.rm('shake'); await v.move(60, { dur: 900, anim: 'walking' }); v.place(60, GROUND + 8);
  d.flip(false); d.pose(AD + 'stand');
  await d.move(-10, { dur: 800, anim: 'walking' }); // out on the road, behind the pup (pup stays in front)
  audio.sfx('dog-sniff'); d.say('?'); v.say('?');
  await sleep(900);
  d.say('♥', { ms: 1500 }); v.pose('valera-puppy'); v.add('wag');
  await toyo(T('c6.ok'));
  await olgaQ('Вышли за пределы участка — и всё, нет никакой агрессии…', '08.04.2025');
  await page(P['p-neutral']);

  // the cups
  await cut({ date: '15 апреля 2025', place: T('tc.c6d') }, async () => { scene({ bg: 'dacha', layers: ['dacha-metal'] }); await camCenter(640, 0); });
  audio.ambient('day');
  const d2 = actor(AD + 'stand', { x: 470, z: 9 }); setIdle(d2, adultIdle);
  const v2 = actor('valera', { x: 600, z: 11, scale: .78 }); v2.add('wag');
  const cups = actor('cups', { x: 700, z: 10 }); await cups.dropIn(GROUND, { from: 200 });
  audio.tune('run');
  await G.roam({
    dog: d2, companion: v2, bounds: [120, 1680],
    platforms: [{ x1: 815, x2: 1005, y: 432, onLand: (dog, ctx) => { v2.hop(); ctx.toast('Валера, смотри как я умею!'); } }],
    goalText: 'Погоняйся с Валерой по даче и набеги на стаканчики!',
    hotspots: [
      { id: 'pond6', x: 1620, label: 'Прудик', markerY: 400, onUse: async (dog, ctx) => {
        v2.hop(); audio.yip(); ctx.toast('Валера чуть не шлёпнулся в воду!'); await sleep(500);
      } },
      { id: 'cups6', x: 700, label: 'Раскидать стаканчики ▸', markerY: 410, goal: true, onUse: async dog => {
        cups.add('shake'); audio.sfx('ui-pop'); letter(T('c6.horses'), 740, 320, { size: 32 });
        v2.hop(); await sleep(650); cups.rm('shake');
      } },
    ],
    onBark: async (dog, near, ctx) => {
      v2.hop(); audio.yip(); letter('ТЯФ!', v2.x, v2.y - v2.h - 14, { size: 28 });
      ctx.toast('Носятся, как кони!'); await sleep(380);
    },
  });
  audio.tune(null); v2.rm('running'); v2.rm('walking'); d2.pose(AD + 'stand');
  letter('ВАЛЕРА-а-а… а-а… а…', 650, 160, { size: 28, rot: 0, ms: 3400 });
  await olgaQ('Тоёка сам стал щенком… они вместе носятся, как кони', '15.04.2025');
  await page(P['p-cups']);

  // May: a rope, a post, a clasp
  await cut({ date: '12 мая 2025', place: T('tc.c6e') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-construction', 'night'], sky: '#1a2744', tintName: 'night' }); await camCenter(600, 0);
  });
  audio.ambient('night');
  const post = actor('post', { x: 470, z: 8 });
  const e = actor(AD + 'sit', { x: 620, z: 9 }); setIdle(e, adultIdle);
  const r = G.rope({ x: 470, y: GROUND - 170 }, e);
  const clasp = actor('clasp', { x: 0, y: 0, z: 10, scale: .6 });
  const nk = r.neck(); clasp.place(nk.x, nk.y + 20);
  await toyo(T('c6.rope'));
  await gSwipe({ dir: 'any', times: 2, at: clasp.center(), text: T('g.clasp'), onSwipe: async i => { clasp.add('shake'); audio.sfx('fence-rattle', { vol: .4, rate: 1.6 }); await sleep(400); clasp.rm('shake'); letter(i ? 'щёлк!' : 'хм…', 640, 360, { size: 28 }); } });
  r.drop(); await clasp.move(nk.x, { y: GROUND + 4, dur: 300, anim: '' });
  e.pose(AD + 'sneak'); e.flip(true); await e.move(cam.x - 260, { dur: 2200, anim: 'walking' });
  await G.manga({ layout: '3v', panels: [
    { bg: 'night', items: [{ svg: G.CLOCK.replace('<svg', '<svg width="100%" height="100%"'), x: 6, y: 10, w: 34, h: 80 }, SFX('5:00', 66, 26, 18, { cls: 'dark' })] },
    { bg: 'tone', items: [I('clasp', 26, 92, 60), QT('Замок целый, он не поломан…', 'Оля · 12.05.2025', 64, 18, { w: 66 })] },
    { bg: 'sky', items: [I('toyoka-adult-wings', 50, 92, 80, { cls: 'float' }), QT('Они научатся летать, но они всё равно убегут. Это сибы.', 'Оля', 50, 4, { w: 92 })] },
  ] });
  await page(P['p-sibas']);

  // the return: creep forward, always facing her
  night(false, ''); r.remove(); clasp.remove();
  const olgaRet = actor('olga-scold', { x: 705, z: 8, scale: .84, flip: true });
  const meat = actor('meat', { x: 600, y: GROUND - 82, z: 13 });
  await olgaRet.appear(450); await meat.appear(300);
  e.place(cam.x - 140, GROUND); e.flip(false); e.pose(AD + 'sneak'); e.el.style.opacity = 1;
  await e.move(cam.x + 90, { dur: 1300, face: false }); e.say('sweat', { ms: 2000 });
  await olgaQ('Здравствуйте. Ты где был? Шлялся сутки.', '12.05.2025');
  const stepsTo = [cam.x + 150, cam.x + 200, cam.x + 245, cam.x + 285].map(x => Math.min(x, 500));
  await gTap({ at: { x: 600, y: 420 }, times: 4, text: T('g.creep'), onTap: async i => {
    e.flip(false); e.pose(AD + 'sneak'); await e.move(stepsTo[i], { dur: 700, face: false, anim: 'walking' });
    if (i === 1) e.say('?', { ms: 1200 });
  } });
  e.pose(AD + 'eat'); meat.remove(); audio.munch(); letter('ням', e.x + 40, 360, { size: 28 });
  olgaRet.pose('olga-happy'); olgaRet.say('♥', { ms: 1800 });
  await olgaQ('Иди сюда, Тоёка. Иди мяско дам… Пришёл, молодец.', '12.05.2025');
  await page(P['p-shlyalsya']);
  audio.stopAll(); chapterDone(6);
}

/* ============ CHAPTER 7 ============ */
async function ch7() {
  await seal({ n: 7, title: 'Герой нашего времени', stamp: 'Герой', years: 'август 2025 — февраль 2026', sub: T('seal.c7') });
  // Носик arrives
  await cut({ date: 'август 2025', place: T('tc.c7a') }, async () => { scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026'] }); await camCenter(1100, 0); });
  audio.ambient('day');
  const d = actor(AD + 'sit', { x: 1160, z: 9, flip: true }); setIdle(d, adultIdle);
  const kit = actor('nosik-kitten', { x: 1010, z: 11 });
  await G.carryIn(kit, { x: 1010, y: GROUND });
  d.pose(AD + 'walk'); await d.move(1080, { speed: 90 }); audio.sfx('dog-sniff');
  kit.add('shake'); audio.sfx('cat-hiss'); kit.say('💢');
  d.hop(); d.say('!?'); await d.move(1130, { dur: 300, face: false, anim: '' }); d.pose(AD + 'sit'); kit.rm('shake');
  await G.manga({ layout: '2v', panels: [
    { bg: 'pink', items: [I('nosik-kitten', 28, 96, 70), QT('Я котёнка назвала Носик, потому что у него очень длинный носик', 'Оля · 06.08.2025', 66, 10, { w: 62 })] },
    { bg: 'tone', items: [F('toyo-confused', { x: 30, h: 96 }), DOG(T('c7.nose'), 68, 10, { w: 58 })] },
  ] });
  await G.manga({ layout: '2v', panels: [
    { bg: 'cream', items: [F('olga-scold-face', { x: 26, h: 92, y: 100 }), QT('Это наш кот, не смей трогать', 'Оля · 13.11.2025', 66, 8, { w: 60 })] },
    { bg: 'speed', items: [F('toyo-salute', { x: 64 }), DOG(T('c7.salute'), 26, 14, { w: 44 })] },
  ] });
  await page(P['p-nosik']);

  // Misha leaves (feelings)
  await G.timecard({ date: 'октябрь 2025', place: T('tc.c7b') });
  await G.manga({ layout: '4v', panels: [
    { bg: 'sky', sound: 'car-door', items: [I('car-side', 60, 100, 92, { cls: 'slidein' }), F('valera-happy', { x: 22, h: 80, y: 96 })] },
    { bg: 'tone', items: [F('toyo-sad', { x: 24, h: 104, y: 106 }), DOG(T('c7.gone'), 76, 12, { w: 42 })] },
    { bg: 'cream', items: [I('doghouse-heated', 50, 100, 86), SFX('~', 80, 20, 14)] },
    { bg: 'white', items: [F('olga-face', { x: 20, h: 84, y: 102 }), QT('Мишу мы, наверное, больше не привезём сюда на участок… В общем, Миша у нас будет жить дома.', 'Оля · 29.10.2025', 64, 10, { w: 68 })] },
  ] });
  const dh = actor('doghouse-heated', { x: 1250, z: 6 });
  d.place(1150, GROUND); d.pose(AD + 'sad'); d.flip(false); await camCenter(1200, 600);
  const nos = actor('nosik', { x: 1500, z: 10, flip: true });
  await nos.move(1060, { speed: 80 }); nos.say('♥', { ms: 1500 });
  await toyo(T('c7.nosik2'));
  d.pose(AD + 'sit');
  await olgaQ('Булка на ножках! Ты же моя радость, ты моя безупречная собака, особенно в сравнении с другими…', '04.11.2025');
  d.pose(AD + 'proud'); d.say('sparkle');
  await page(P['p-tsar']);

  // «как в ресторане»: first patrol the 2026 dacha, then dinner is served
  await cut({ date: '13 ноября 2025', place: T('tc.c7c') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-autumn'] }); await camCenter(1150, 0);
  });
  audio.ambient('day');
  const g = actor(AD + 'stand', { x: 1180, z: 9, flip: true }); setIdle(g, adultIdle);
  const nos7 = actor('nosik', { x: 1110, z: 8 });
  const duck7 = actor('duck-white', { x: 1585, z: 7, flip: true });
  const hen7 = actor('hen-brown', { x: 1650, z: 7, flip: true });
  await G.roam({
    dog: g, bounds: [140, 1700],
    platforms: [{ x1: 815, x2: 1005, y: 432, onLand: (dog, ctx) => { dog.say('sparkle'); ctx.toast('Единоличный царь горы!'); } }],
    goalText: 'Обойди обновлённую дачу · когда готов — подойди к камню на ужин',
    hotspots: [
      { id: 'nos7', x: 1110, label: 'Носик', markerY: 395, onUse: async (dog, ctx) => {
        audio.sfx('cat-meow', { vol: .6 }); nos7.hop(); nos7.say('♥');
        ctx.toast('Это наш кот, не смей трогать. Поняла.'); await sleep(550);
      } },
      { id: 'dh7', x: 1255, label: 'Тёплая будка', markerY: 385, onUse: async (dog, ctx) => {
        dog.say('♥'); ctx.toast('Тёплый кокосовый пол — я тут как король!'); await sleep(500);
      } },
      { id: 'coop7', x: 1605, label: 'Курятник и утка', markerY: 365, onUse: async (dog, ctx) => {
        duck7.hop(); hen7.hop(); audio.sfx('duck-quack', { vol: .55 }); audio.sfx('hen-cluck', { vol: .5 });
        ctx.toast('Раз… два… все куры и утка на месте!'); await sleep(600);
      } },
      { id: 'dinner7', x: 960, label: 'Дачный ужин ▸', markerY: 385, goal: true, onUse: async dog => {
        dog.say('!'); await sleep(200);
      } },
    ],
    onBark: async (dog, near, ctx) => {
      if (dog.x > 1380) { duck7.hop(); hen7.hop(); audio.sfx('duck-quack', { vol: .6 }); ctx.toast('Утка возмущённо крякает!'); }
      else if (Math.abs(dog.x - nos7.x) < 180) { nos7.say('💢'); audio.sfx('cat-hiss', { vol: .35 }); ctx.toast('Носик недовольно щурится.'); }
      await sleep(360);
    },
  });
  nos7.remove(); duck7.remove(); hen7.remove();
  g.place(1160, GROUND); g.pose(AD + 'sit'); g.flip(true); await camCenter(1050, 500);
  const ch = await G.handIn('olga-hand', 950, GROUND - 30, { stay: true });
  const chick = actor('chicken-whole', { x: 960, z: 7 }); await chick.appear(300);
  await ch.move(cam.x - 220, { dur: 600, anim: '', face: false }); ch.remove();
  await chickenLook(g, chick);
  await toyo(T('c7.chimkin'));
  await gDontTouch({ ms: 3000, at: chick, text: T('g.dont'), onTouch: () => { g.say('💢', { ms: 900 }); } });
  await olgaQ('Он говорит: «Я не убийца, Оля. Сделай мне, как в ресторане».', '13.11.2025');
  const knife = await G.handIn('hand-knife', 900, GROUND - 60, { stay: true });
  for (let i = 0; i < 3; i++) { await knife.move(900, { y: GROUND - 20, dur: 160, anim: '', face: false }); audio.sfx('impact', { vol: .3 }); await knife.move(900, { y: GROUND - 60, dur: 160, anim: '', face: false }); }
  chick.pose('chicken-chopped'); sparkle(960, 470, 5);
  await knife.move(cam.x - 220, { dur: 600, anim: '', face: false }); knife.remove();
  g.pose(AD + 'nose'); g.say('?'); letter(T('c7.crows'), g.x, g.y - 220, { size: 24 }); await sleep(1300);
  await gTap({ at: chick, text: T('g.eat'), radius: 80 });
  g.pose(AD + 'eat'); await g.move(1010, { dur: 400, face: false }); audio.munch(); letter(T('c7.dainty'), 1000, 360, { size: 24 });
  await sleep(1000); chick.remove();
  await page(P['p-restaurant']);

  // the cameras + Operation «Egg»
  const cam2 = actor('cctv', { x: 1185, y: 372, z: 8 });
  const hh = await G.handIn('hand-hammer', 1150, 380, { stay: true }); audio.sfx('hammer'); await sleep(400); audio.sfx('cctv-beep');
  await hh.move(cam.x - 220, { dur: 600, anim: '', face: false }); hh.remove();
  audio.tune('sneak');
  await swap(async () => {
    await G.bigTitle(T('c7.op'), { sub: T('c7.op.sub'), style: 'spy' });
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'night'], sky: '#1a2744', cctv: true });
    await camCenter(1450, 0);
  });
  audio.ambient('night');
  actor('eggshells', { x: 1340, z: 6 });
  const n2 = actor('nosik', { x: 1270, z: 7 });
  await olgaQ('Я вот столько нашла здесь скорлупы… Может, с собакой на пару они здесь яйца жрут.', '31.12.2025');
  n2.say('?');
  const times = ['23:01', '00:01', '01:01'];
  for (const tm of times) {
    G.cctvClock('CAM 2 · ' + tm);
    const thief = actor(AD + 'sneak', { x: 1260, z: 9 });
    await thief.move(1600, { dur: 1300, anim: 'walking' });
    thief.pose(AD + 'heist'); thief.flip(true); audio.sfx('hen-cluck', { vol: .3 });
    await thief.move(1250, { dur: 1300, anim: 'walking' }); audio.munch(); thief.remove();
  }
  G.cctvClock('');
  audio.tune(null);
  await olgaQ('За яйцами так ходит, как на фабрику, по расписанию', '20.01.2026');
  await G.manga({ layout: 'splash', panels: [
    { bg: 'cream', items: [TXT(T('c7.receipt'), 'receipt', 50, 8, { rot: -3 }), F('toyo-smug', { x: 78, h: 44, y: 100 }), CAP(T('c7.fans'), 34, 80, { w: 62 })] },
  ] });
  await page(P['p-eggs']);

  // the hen: context, scolding, ledger, reconstruction
  await swap(async () => {
    await G.manga({ layout: '3v', panels: [
      { bg: 'cctv', items: [SFX('● ●', 50, 30, 14, { color: '#ffe46b' }), CAP('CAM 1 · 02:14', 22, 6)] },
      { bg: 'cctv', shake: true, sound: 'hen-squawk', items: [I('wild-cat-hen', 50, 96, 70), SFX('КО-КО!', 76, 10, 13, { cls: 'dark' })] },
      { bg: 'cctv', items: [SFX('?', 50, 18, 26, { cls: 'dark' }), CAP(T('c7.where'), 50, 74, { w: 80 })] },
    ] });
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-snow'] }); await camCenter(1150, 0);
  });
  audio.ambient('wind');
  const s = actor(AD + 'sit', { x: 1180, z: 9 }); setIdle(s, adultIdle);
  const olga7 = actor('olga-scold', { x: 960, z: 8, scale: .84 }); await olga7.appear(400);
  await olgaQ('Э, рыжий жиртрест!', '20.01.2026');
  s.say('💢');
  await toyo(T('c7.notasleep'));
  const led = actor('ledger', { x: 1150, y: 470, z: 12, scale: 1.5 }); await led.appear(400);
  for (let i = 1; i <= 18; i++) { letter(String(i), 1080 + (i % 6) * 24, 300 - Math.floor(i / 6) * 26, { size: 20, ms: 900 }); audio.blip(); await sleep(90); }
  letter('+ 🦆', 1150, 210, { size: 30 }); await sleep(600);
  letter(T('c7.alive'), 1150, 160, { size: 34, rot: -3, ms: 3000 }); audio.chime();
  await sleep(1200); led.remove();
  await G.bigTitle(T('c7.recon'), { style: 'drama', wait: true });
  frameEl.classList.add('sepia');
  const hen = actor('hen-black', { x: 1300, z: 8 });
  const wc = actor('wild-cat', { x: 1500, z: 9, flip: true }); await wc.move(1340, { dur: 700 });
  wc.pose('wild-cat-hen'); hen.remove(); s.say('!');
  s.pose(AD + 'charge');
  await gHold({ at: s, ms: 1200, text: T('g.save'), onStart: () => audio.bark() });
  await s.move(1290, { dur: 400, anim: 'running' });
  wc.pose('wild-cat'); wc.flip(false); const hen2 = actor('hen-black', { x: 1350, z: 8 }); hen2.hop();
  await wc.move(1900, { dur: 700, anim: 'running' }); wc.remove();
  frameEl.classList.remove('sepia');
  olga7.pose('olga-happy'); olga7.say('♥', { ms: 2000 });
  await olgaQ('Собака спасла. Ой, я не могу, я сейчас расплачусь, друзья. И моя Таёшечка спасла курицу!', '20.01.2026');
  s.pose(AD + 'proud');
  await page(P['p-hen']);

  // the duck, 14 Jan ~22:00, on camera
  await swap(async () => { scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'night'], sky: '#1a2744', cctv: true }); await camCenter(1450, 0); });
  audio.ambient('night');
  G.cctvClock('CAM 1 · 14.01 · 22:00');
  const duck = actor('duck-white', { x: 1500, z: 8 });
  const shadow = actor('wild-cat', { x: 1600, z: 9, flip: true }); shadow.add('silhouette');
  const k = actor(AD + 'sit', { x: 1320, z: 9 });
  duck.add('shake'); audio.sfx('duck-quack');
  await gTap({ at: shadow, text: T('g.help'), radius: 90 });
  k.pose(AD + 'charge'); audio.bark(); await k.move(1570, { dur: 500, anim: 'running' });
  dust(1610, GROUND, 900); shadow.flip(false); await shadow.move(2000, { dur: 600, anim: 'running' });
  duck.rm('shake'); k.pose(AD + 'walk'); await k.move(1440, { dur: 500 }); k.pose(AD + 'sit');
  for (const word of [T('c7.count1'), T('c7.count2'), T('c7.count3')]) { letter(word, 1440, 330, { size: 26, ms: 1400 }); await sleep(800); }
  G.cctvClock('');
  await olgaQ('Преступник был нейтрализован специальной службой охраны курятника под руководством Сибабибу…', '03.02.2026');
  G.cctvClock('');
  await swap(async () => { scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-snow'] }); await camCenter(1150, 0); });
  audio.ambient('wind');
  const hero = actor(AD + 'sit', { x: 1120, z: 9 }); setIdle(hero, adultIdle);
  const olgaHero = actor('olga-happy', { x: 945, z: 8, scale: .84 }); await olgaHero.appear(400);
  olgaHero.say('♥', { ms: 2000 });
  await olgaQ('Где герой нашего времени? Где моя героическая сиба?', '03.02.2026');
  const plate = await G.handIn('hand-plate', 1060, GROUND - 40, { stay: true }); audio.sfx('chime');
  await olgaQ('Купила манты, чтобы приехать сразу Тоёку угостить… Заслужил, моя радость!', '03.02.2026');
  hero.pose(AD + 'eat'); audio.munch(); letter(T('c7.manty'), 1120, 360, { size: 30 });
  await sleep(1100);
  await plate.move(cam.x - 220, { dur: 600, anim: '', face: false }); plate.remove();
  await page(P['p-duck']);

  // February: the heated doghouse and the evicted cat
  await cut({ date: 'февраль 2026', place: T('tc.c7d') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026'], tintName: 'fog' }); await camCenter(1150, 0);
  });
  audio.ambient('wind');
  const dh2 = actor('doghouse-heated', { x: 1250, z: 6 });
  const peek = actor(AD + 'peek', { x: 1246, y: 500, z: 7, scale: .75 }); peek.el.style.opacity = 1;
  const box = actor('nosik-box', { x: 1040, z: 8 }); box.say('💢', { ms: 2500 });
  const olgaDict = actor('olga-scold', { x: 895, z: 8, scale: .82 }); await olgaDict.appear(350);
  await olgaQ('Тоёка, ты что, рыжий диктатор? Ты Ким Чен Ын? Ты зачем кота выгнал-то?', '03.02.2026');
  await G.manga({ layout: '2v', panels: [
    { bg: 'tone', items: [F('nosik-offended', { x: 32 }), TXT(T('c7.cat'), 'speech', 70, 10, { w: 56 })] },
    { bg: 'pink', items: [F('toyo-smug', { x: 66 }), DOG(T('c7.king'), 32, 10, { w: 60 })] },
  ] });
  await page(P['p-king']);
  audio.stopAll(); chapterDone(7);
}

/* ============ EPILOGUE ============ */
async function epilogue() {
  await seal({ n: 8, title: 'Дорогой дневник', stamp: '2026', years: 'апрель — декабрь 2026', sub: T('seal.ep') });
  await cut({ date: 'апрель 2026', place: T('tc.ep1') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026'], tintName: 'dawn' }); await camCenter(905, 0);
  });
  audio.ambient('day');
  const d = actor(AD + 'lie', { x: 905, y: 432, z: 9 }); setIdle(d, adultIdle);
  await toyo(T('ep.shed'));
  const fh = await G.handIn('hand-fur', 990, 400, { stay: true });
  const tuft = actor('fur-tuft', { x: 1010, y: 432, z: 10 }); await tuft.appear(300);
  await fh.move(cam.x - 220, { dur: 600, anim: '', face: false }); fh.remove();
  const bird = actor('bird-small', { x: cam.x + viewW() + 60, y: 200, z: 12, flip: true });
  audio.sfx('wings-flap'); audio.sfx('bird-chirp');
  await bird.move(1010, { y: 420, dur: 1600, anim: '', face: false });
  tuft.remove(); d.say('?'); audio.sfx('bird-chirp');
  bird.flip(false); audio.sfx('wings-flap');
  await bird.move(cam.x + viewW() + 80, { y: 120, dur: 1500, anim: '', face: false }); bird.remove();
  await G.manga({ layout: 'splash', panels: [
    { bg: 'sky', items: [I('nest-tree', 50, 100, 150, { cls: 'panup' }), SFX(T('ep.nest.sfx'), 50, 6, 13), DOG(T('ep.nest'), 50, 78, { w: 86, delay: 2600, cls: 'pop' })] },
  ] });
  await olgaQ('Забирают вот эту его шерсть и вьют из неё гнёзда себе', '14.04.2026');
  await page(P['p-fur']);

  // Пушкин, and the arrest
  await cut({ date: '18 ноября 2026', place: T('tc.ep2') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-metal-nogate', 'dacha-2026', 'dacha-autumn'] }); await camCenter(860, 0);
  });
  audio.ambient('day');
  const t = actor(AD + 'sit', { x: 760, z: 9 }); setIdle(t, adultIdle);
  const sofEp = actor('sofia', { x: 1075, z: 9, scale: .84, flip: true }); await sofEp.appear(350);
  const olgaEp = actor('olga-happy', { x: 1180, z: 8, scale: .84, flip: true }); await olgaEp.appear(350);
  const push = actor('pushkin', { x: 1030, z: 11, flip: true }); await push.appear(350);
  await push.move(965, { speed: 120 }); push.hop(); audio.yip();
  push.add('wag'); t.add('tilt');
  const c = G.cloud(t, { kind: 'thought', items: [I('hen-brown', 18, 92, 46), SFX('?', 34, 20, 14), I('valera-puppy', 50, 92, 40), SFX('?', 66, 20, 14), TXT('🐭', 'sfx', 82, 40, { size: 18, rot: 0 }), SFX('?', 94, 20, 14)] });
  await olgaQ('Ты вообще что? Курица, собака, мышь. Ты что вообще такое?', '18.11.2026');
  await c.close(); t.rm('tilt');
  await camCenter(300, 1100);
  push.remove(); sofEp.remove(); olgaEp.remove();
  const gate = actor('gate-closed', { x: 150, z: 8 });
  t.place(560, GROUND); t.pose(AD + 'walk'); t.flip(true); await t.move(260, { speed: 160 });
  t.say('!'); audio.sfx('fence-rattle');
  await toyo(T('ep.out'));
  t.pose(AD + 'sulk'); t.flip(false);
  const mug = actor('mugshot-board', { x: 260, y: GROUND - 30, z: 5, scale: 1.1 }); await mug.appear(500);
  const bars = actor('jail-bars', { x: 260, y: -20, z: 14, scale: .8 });
  await bars.move(260, { y: GROUND + 20, dur: 380, anim: '', face: false, ease: 'cubic-bezier(.6,0,.8,.2)' });
  audio.sfx('metal-clang'); G.flash();
  letter('ТОЁКА · 2026', 260, GROUND - 60, { size: 22, rot: 0, stay: true, color: '#fff' });
  letter(T('ep.arrested'), 260, 200, { size: 38, rot: -6, stay: true });
  await olgaQ('Он впечатался своей толстой… в эту сетку. И всё, говорит, я арестован.', '18.11.2026');
  await page(P['p-arrest']);

  // 26 December
  await cut({ date: '26 декабря 2026', place: T('tc.ep3') }, async () => {
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-snow'], tintName: 'dawn' }); await camCenter(1300, 0);
  });
  snowfall(true); audio.ambient('wind');
  const e = actor(AD + 'sit', { x: 1220, z: 9 }); setIdle(e, adultIdle);
  const car = actor('car-side', { x: 1450, z: 7 });
  audio.sfx('car-door'); await sleep(600);
  await car.move(2200, { dur: 2600, anim: '' }); car.remove();
  await toyo(T('ep.guests'));
  await gSwipe({ dir: 'any', at: e, text: T('g.freedom') });
  audio.tune('run');
  e.flip(true); await follow(e, 500, { speed: 520 });
  e.flip(false); await follow(e, 900, { speed: 520 });
  letter('Свобода!', 900, 240, { size: 52, stay: true });
  e.pose(AD + 'lie'); audio.tune(null); audio.chime();
  await sleep(1000);
  await page(P['p-last']);
  snowfall(false); audio.stopAll(); chapterDone(8);
  store.patch({ done: true });
}

/* ============ flow & menus ============ */
const CHAPTERS = [
  { n: 0, title: 'Пролог: та самая ночь', years: 'сентябрь 2022', run: prologue },
  { n: 1, title: 'Шерстяной носочек', years: 'декабрь 2021', run: ch1 },
  { n: 2, title: 'Такояки', years: 'декабрь 2021 — январь 2022', run: ch2 },
  { n: 3, title: 'Самурай', years: '2022', run: ch3 },
  { n: 4, title: 'Совсем деревенская собачка', years: 'июль 2023 — лето 2024', run: ch4 },
  { n: 5, title: 'Акела', years: 'июль — ноябрь 2024', run: ch5 },
  { n: 6, title: 'Таёшечкин', years: 'ноябрь 2024 — май 2025', run: ch6 },
  { n: 7, title: 'Герой нашего времени', years: 'август 2025 — февраль 2026', run: ch7 },
  { n: 8, title: 'Эпилог: Свобода!', years: '2026', run: epilogue },
];
let playing = false;
async function playFrom(n, single = false) {
  if (playing) return; playing = true;
  show('#screen-title', false); show('#screen-chapters', false);
  for (let i = n; i < CHAPTERS.length; i++) {
    if (i === 0) chapterDone(0);
    await CHAPTERS[i].run();
    if (single) break;
  }
  playing = false; hush(); label('');
  if (G.AUTO || G.AUTO_DONE_HOOK) { document.title = 'AUTO-DONE'; $('#chapter-label').textContent = 'AUTO-DONE'; return; }
  location.reload();
}
/* ============ FREE ROAM DACHA SANDBOX ============ */
async function playSandbox() {
  if (playing) return; playing = true;
  show('#screen-title', false); show('#screen-chapters', false);
  $('#chapter-label').textContent = 'Свободная дача · 2026';
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026'], zoom: 1.0 });
  await camCenter(920, 0);
  audio.ambient('day');

  const dog = actor(AD + 'stand', { x: 960, z: 10 }); setIdle(dog, adultIdle);
  const valera = actor('valera', { x: 810, z: 9, scale: .84 }); valera.add('wag');
  const nosik = actor('nosik', { x: 1140, z: 8, flip: true });
  const pushkin = actor('pushkin', { x: 325, z: 8 });
  const sofiaSb = actor('sofia', { x: 405, z: 7, scale: .78, flip: true });
  const gelikSb = actor('gelik-happy', { x: 690, z: 7, scale: .80 });
  const olgaSb = actor('olga-happy', { x: 1355, y: GROUND - 12, z: 7, scale: .78, flip: true });
  const dadSb = actor('songgeun', { x: 1420, y: GROUND - 12, z: 7, scale: .80, flip: true });
  const duck = actor('duck-white', { x: 1510, y: GROUND - 6, z: 7, flip: true });
  const hen1 = actor('hen-black', { x: 1575, y: GROUND - 16, z: 7, flip: true });
  const hen2 = actor('hen-brown', { x: 1635, y: GROUND - 20, z: 7, flip: true });
  let fire = null, eggsStolen = 0;

  function applySeason(s) {
    removeLayer('dacha-autumn'); removeLayer('dacha-snow'); removeLayer('night');
    snowfall(false); rain(false);
    if (fire) { fire.remove(); fire = null; }
    if (s === 'summer') {
      frameEl.style.backgroundColor = '#8fbadb'; setTint(''); audio.ambient('day');
    } else if (s === 'autumn') {
      addLayer('dacha-autumn', 3); frameEl.style.backgroundColor = '#8fbadb'; setTint(''); audio.ambient('wind');
    } else if (s === 'winter') {
      addLayer('dacha-snow', 4); snowfall(true); frameEl.style.backgroundColor = '#c8dceb'; setTint(''); audio.ambient('wind');
    } else if (s === 'night') {
      addLayer('night', 3); frameEl.style.backgroundColor = '#1a2744'; setTint('night');
      fire = actor('campfire', { x: 1085, z: 6, scale: .8 }); audio.ambient('fire');
    }
    G.refreshAtmosphere && G.refreshAtmosphere();
  }

  await G.roam({
    dog,
    companion: valera,
    bounds: [90, 1730],
    sandbox: true,
    initialSeason: 'summer',
    onSeason: applySeason,
    onExit: () => { audio.stopAll(); playing = false; buildMenu(); show('#screen-title'); },
    platforms: [{
      x1: 815, x2: 1005, y: 432,
      onLand: (d, ctx) => {
        d.say('sparkle');
        ctx.toast('Акела на своём камне. Всё под контролем!');
      },
    }],
    goalText: 'Свободная прогулка по даче · бегай, прыгай на камень, копай и навещай всех',
    hotspots: [
      { id: 'sb-gate', x: 155, label: 'Ворота', markerY: 360, onUse: async (d, ctx) => {
        audio.sfx('fence-rattle', { vol: .45 }); d.say('?');
        ctx.toast('Железная рабица… так просто уже не прогрызёшь!'); await sleep(550);
      } },
      { id: 'sb-pushkin', x: 355, label: 'София и Пушкин', markerY: 280, onUse: async (d, ctx) => {
        pushkin.hop(); sofiaSb.hop(); sofiaSb.say('♥', { ms: 1600 }); audio.yip(); d.say('?');
        ctx.toast('София привезла Пушкина — кто он вообще, курица или собака?'); await sleep(650);
      } },
      { id: 'sb-beds', x: 545, label: 'Грядки', markerY: 400, action: 'dig', onUse: async (d, ctx) => {
        d.pose(AD + 'dig'); audio.sfx('dog-dig', { vol: .75 }); dust(d.x, d.y - 12, 900);
        olgaSb.pose('olga-scold'); setTimeout(() => olgaSb.pose('olga-happy'), 1800);
        ctx.toast('Копаю Олин салат! Ну а шо он тут растёт.'); await sleep(800);
      } },
      { id: 'sb-gelik', x: 690, label: 'Гелик', markerY: 315, onUse: async (d, ctx) => {
        gelikSb.hop(); gelikSb.say('♥', { ms: 1800 }); audio.chime(); d.say('♥');
        ctx.toast('Гелик обнимает Тоёку — прямо как в первый вечер под дождём!'); await sleep(650);
      } },
      { id: 'sb-boulder', x: 910, label: 'Камень Акелы', markerY: 245, onUse: async (d, ctx) => {
        await d.move(910, { y: 432, dur: 400, anim: '' }); d.pose(AD + 'lie'); d.say('zzz', { ms: 2000 });
        ctx.toast('Самый удобный камень в мире…'); await sleep(900);
      } },
      { id: 'sb-nosik', x: 1140, label: 'Носик', markerY: 395, onUse: async (d, ctx) => {
        nosik.hop(); audio.sfx('cat-meow', { vol: .65 }); nosik.say('♥');
        ctx.toast('Носик — наш кот. Трогать нельзя, дружить можно.'); await sleep(600);
      } },
      { id: 'sb-doghouse', x: 1255, label: 'Тёплая будка', markerY: 375, onUse: async (d, ctx) => {
        d.pose(AD + 'proud'); d.say('sparkle');
        ctx.toast('Кокосовый ковёр и тёплый пол — я тут как царь!'); await sleep(650);
      } },
      { id: 'sb-family', x: 1385, label: 'Оля и Сонгын', markerY: 255, onUse: async (d, ctx) => {
        olgaSb.hop(); dadSb.hop(); olgaSb.say('♥', { ms: 1800 }); dadSb.say('♥', { ms: 1800 });
        audio.chime(); d.pose(AD + 'proud'); d.say('sparkle');
        ctx.toast('Оля с Сонгыном смеются на веранде: «Булка на ножках!»'); await sleep(700);
      } },
      { id: 'sb-coop', x: 1555, label: 'Украсть яйцо (1%)', markerY: 340, onUse: async (d, ctx) => {
        eggsStolen++;
        d.pose(AD + 'heist'); audio.sfx('hen-cluck', { vol: .55 }); duck.hop(); hen1.hop(); hen2.hop();
        letter(`ЯЙЦО #${eggsStolen}!`, d.x, d.y - 165, { size: 30 });
        ctx.toast(`Операция «Яйцо» №${eggsStolen}. Законный один процент за охрану!`);
        await sleep(950);
      } },
    ],
    onBark: async (d, near, ctx) => {
      valera.hop(); audio.yip();
      if (d.x > 1380) {
        duck.hop(); hen1.hop(); hen2.hop();
        audio.sfx('duck-quack', { vol: .6 }); audio.sfx('hen-squawk', { vol: .45 });
        ctx.toast('Куры и утка в рассыпную — проверка боеготовности!');
      } else if (Math.abs(d.x - 1385) < 160) {
        olgaSb.hop(); dadSb.hop(); olgaSb.say('♥'); dadSb.say('♥');
        ctx.toast('Оля и Сонгын смеются: «Ох и голос у тебя, Тоёка!»');
      } else if (Math.abs(d.x - nosik.x) < 180) {
        nosik.hop(); nosik.say('💢'); audio.sfx('cat-hiss', { vol: .4 });
        ctx.toast('Носик недовольно фырчит!');
      } else if (Math.abs(d.x - pushkin.x) < 180) {
        pushkin.hop(); pushkin.say('!?');
        ctx.toast('Пушкин подпрыгнул на месте!');
      } else {
        ctx.toast('Эхо по всем горам: ГАВ-а-а…');
      }
      await sleep(380);
    },
  });
  audio.stopAll(); playing = false;
}

function buildMenu() {
  const s = store.get(), m = $('#menu'); m.innerHTML = '';
  const btn = (t, fn, cls = '', host = m) => {
    const b = document.createElement('button');
    b.className = 'menu-btn' + (cls ? ' ' + cls : '');
    b.textContent = t;
    b.onclick = () => { audio.ensure(); audio.pop(); fn(); };
    host.appendChild(b);
  };
  const next = (s.chapter == null ? -1 : s.chapter) + 1;
  if (s.chapter == null) btn('Открыть дневник', () => playFrom(0));
  else if (next < CHAPTERS.length) btn(`Дальше: ${CHAPTERS[next].title}`, () => playFrom(next));
  else btn('Листать дневник', () => diary.open(0));
  btn('Свободная дача (гулять за Тоёку)', playSandbox, 'secondary');
  if (s.chapter != null) {
    const row = document.createElement('div'); row.className = 'menu-row'; m.appendChild(row);
    btn('Главы', openChapters, 'ghost', row);
    if (next < CHAPTERS.length) btn('Дневник', () => diary.open(0), 'ghost', row);
    else btn('Сначала', () => playFrom(0), 'ghost', row);
  }
  $('.cover-dog').innerHTML = artSVG('toyoka-adult-sit');
}
function openChapters() {
  const s = store.get(), ol = $('#chapter-list'); ol.innerHTML = '';
  const maxOpen = (s.chapter == null ? -1 : s.chapter) + 1;
  CHAPTERS.forEach(c => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.innerHTML = `<span class="n">${c.n === 0 ? '·' : c.n === 8 ? '♥' : c.n}</span><span><div class="t">${c.title}</div><div class="y">${c.years}</div></span>`;
    b.disabled = c.n > maxOpen;
    b.onclick = () => { audio.ensure(); playFrom(c.n, c.n < maxOpen); };
    li.appendChild(b); ol.appendChild(li);
  });
  show('#screen-chapters');
}
$('#chapters-close').onclick = () => show('#screen-chapters', false);
$('#btn-home').onclick = () => { if (!playing) { buildMenu(); show('#screen-title'); } else location.reload(); };

/* ============ demos for the review page (gallery.html) ============ */
const DEMO = {
  async manga() {
    scene({ bg: 'dacha', layers: ['night', 'dacha-2022'], sky: '#1a2744', tintName: 'night' }); await camCenter(1200, 0);
    actor('campfire', { x: 1185, z: 6, scale: .8 }); actor('doghouse-2022', { x: 1385, z: 6, scale: .8 });
    const dog = actor(AD + 'sit', { x: 1300, z: 8, flip: true, scale: .8 });
    const dn = actor('dancers', { x: 1050, z: 7, scale: .55 }); await dn.enter('left', 1050, { speed: 160 }); dn.add('walking'); dog.say('!');
    await sleep(800);
    await G.manga({ layout: '3t', panels: [
      { bg: 'night', items: [I('dancers', 50, 100, 82, { cls: 'pulse' }), SFX('ТЫЦ-ТЫЦ', 26, 8, 15, { cls: 'dark' }), SFX('♪♫', 84, 6, 13, { rot: 12, cls: 'dark' }), CAP(T('p0.cap1'), 80, 62, { w: 50 })] },
      { bg: 'speed', items: [F('toyo-shocked'), SFX('?!', 78, 4, 22)] },
      { bg: 'pink', items: [F('toyo-embarrassed', { h: 92 }), DOG(T('p0.diary'), 50, 4, { w: 94 })] },
    ] });
  },
  async challenger() {
    scene({ bg: 'dacha', layers: ['dacha-metal'] }); await camCenter(600, 0);
    const d = actor(AD + 'stand', { x: cam.x + viewW() - 115, z: 9, flip: true });
    const j = actor('jindo', { x: cam.x - 160, z: 8 }); j.add('silhouette'); await j.move(cam.x + 60, { dur: 1400 }); d.say('!');
    await G.manga({ layout: '3t', panels: [
      { bg: 'dark', items: [I('jindo', 50, 100, 86, { filter: 'brightness(0)' }), SFX('!!', 80, 6, 18, { cls: 'dark' }), CAP(T('c5.shadow'), 50, 4, { w: 80 })] },
      { bg: 'speed', shake: true, sound: 'taiko', items: [F('jindo-menace'), CAP(T('c5.jindo'), 50, 4, { w: 90 })] },
      { bg: 'speedDark', items: [F('toyo-determined')] },
    ] });
    await G.manga({ layout: 'vs', panels: [
      { bg: 'red', sound: 'impact', items: [I('toyoka-adult-charge', 34, 60, 50), TXT('ТОЁКА', 'title', 74, 14)] },
      { bg: 'night', sound: 'taiko', items: [I('jindo', 64, 100, 46, { flip: true }), TXT('ЧИНДО', 'title', 26, 74), SFX('VS', 50, 30, 22)] },
    ] });
    d.pose(AD + 'charge');
    let barks = 0;
    await gHold({ at: d, ms: 1600, text: T('g.jindo'), onProgress: (p, down) => { if (down && p > barks * .25) { barks++; audio.bark(); letter('ГАВ!', d.x - 60, d.y - 190, { size: 30 + p * 16 }); } } });
    await jindoFlee(j, d);
  },
  async cloud() {
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-autumn'] }); await camCenter(1050, 0);
    const g = actor(AD + 'sit', { x: 1160, z: 9, flip: true });
    const chick = actor('chicken-whole', { x: 960, z: 7 });
    await chickenLook(g, chick);
    await toyo(T('c7.chimkin'));
  },
  async dream() {
    scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-autumn'] }); await camCenter(560, 0);
    const lone = actor(AD + 'sad', { x: 520, z: 9 });
    await toyo(T('c6.lonely'));
    const dc = G.cloud(lone, { kind: 'dream', items: [I('dream-brother', 34, 100, 90, { cls: 'float' }), I('toyoka-adult-run', 74, 100, 62)] });
    await toyo(T('c6.dream')); await dc.close();
  },
  async card() {
    scene({ bg: 'home' }); await camCenter(420, 0); actor(PUP + 'sad', { x: 200, z: 9 });
    await G.timecard({ date: '17 декабря 2021', place: T('tc.c2') });
    await G.timecard({ date: T('tc.3h'), place: T('tc.3h.place'), icon: G.CLOCK });
  },
  async quote() {
    scene({ bg: 'home' }); await camCenter(790, 0);
    actor('chimin-shocked', { x: 930, y: 262, z: 5, flip: true }); actor(PUP + 'sit', { x: 640, z: 9 });
    await olgaQ('Ты что, это собака на лестницу? Ты ж не кошка!', '14.12.2021');
    await toyo(T('c1.smug'));
    await page(P['p-stairs']);
  },
  async sweater() {
    scene({ bg: 'home' }); await camCenter(420, 0);
    const pup = actor(PUP + 'stand', { x: 400, z: 9 });
    const sw = actor('sweater-giant', { x: 400, y: -20, z: 12, scale: .95 });
    await sw.move(400, { y: 230, dur: 1600, anim: '', face: false }); pup.say('!?', { ms: 2200 });
    await toyo(T('c2.sweater'));
    let shown = 0;
    await gHold({ at: pup, ms: 2200, text: T('g.scream'), onStart: () => { pup.add('shake'); audio.scream(); }, onStop: () => pup.rm('shake'),
      onProgress: (p, down) => { sw.place(400, 230 + p * (GROUND - 30 - 230)); if (p > .82 && !pup.name.endsWith('scream')) { pup.pose(PUP + 'scream'); audio.sfx('fabric'); } if (down && p > shown + .2) { shown = p; letter('А-А-А!', pup.x + (Math.random() * 90 - 45), pup.y - 150 - p * 70, { size: 26 + p * 34 }); audio.scream(); } } });
    sw.remove(); pup.rm('shake'); pup.pose(PUP + 'sweater');
    await toyo(T('pg.sweater'));
  },
  async wall() {
    scene({ bg: 'home-wallpaper' }); await camCenter(420, 0);
    const dog = actor(AD + 'stand', { x: 480, z: 9, scale: .9, flip: true });
    await gSwipe({ dir: 'down', times: 3, at: { x: 380, y: 380 }, text: T('g.scratch'), onSwipe: async i => {
      audio.sfx(i < 2 ? 'scratch' : 'paper-tear'); dog.add('shake'); addLayer('scratch-' + (i + 1), 2 + i); dust(380, 500, 600); await sleep(450); dog.rm('shake'); } });
    dog.flip(false); dog.say('sparkle'); await toyo(T('pg.wallpaper'));
  },
};
async function runDemo(name) {
  show('#screen-title', false);
  $('#chapter-label').textContent = 'демо';
  try { await (DEMO[name] || DEMO.manga)(); } finally {
    hush(); label('');
    await G.waitTap({ prompt: '← назад к обзору' });
    location.href = 'gallery.html#demos';
  }
}

const q = new URLSearchParams(location.search);
buildMenu();
if (q.has('sandbox')) setTimeout(() => playSandbox(), 50);
else if (q.has('demo')) setTimeout(() => runDemo(q.get('demo')), 50);
else if (q.has('ch')) { const n = +q.get('ch'); setTimeout(() => playFrom(n, q.has('one')), 50); }
})();
