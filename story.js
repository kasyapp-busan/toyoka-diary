/* «Дорогой дневник» — the story: pages, prologue, 7 chapters, epilogue, menu. */
(() => {
'use strict';
const {
  $, store, sleep, cam, camTo, camCenter, zoomTo, frameWidth, viewW,
  scene, addLayer, fadeLayer, setTint, actor, letter, rain, snowfall, flash, dust, sparkle, fxEl,
  olga, toyo, say, hush, gTap, gHold, gSwipe, gDrag, gChoose, gDontTouch, gTapAll, setIdle, label,
  page, seal, PAGES, audio, show, diary, artSVG,
} = window.G;
const GROUND = 520;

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

def('p-dance', { chapter: 'Пролог', date: '28 сентября 2022 · ночь на даче',
  voice: 'Дорогой дневник, мне не передать, какой стыд я пережил в эту ночь… Начну сначала.',
  quote: 'Все танцуют / Тоека: дорогой дневник мне не передать какой стыд я пережил в эту ночь 😂', who: 'из комментариев · 759 ♥', ...src('cRGqXA2S9WM') });
def('p-stairs', { chapter: 'Глава 1 · Шерстяной носочек', date: '14 декабря 2021',
  voice: 'Первый день дома. Покорил лестницу. Кот в шоке.',
  quote: 'Ты что, это собака на лестницу? Ты ж не кошка!', ...src('VFLjQkjs1N8', 726) });
def('p-pad', { chapter: 'Глава 1 · Шерстяной носочек', date: '14 декабря 2021',
  voice: 'На пелёнку — с первого раза. И говорят, я пахну шерстяным носочком.',
  quote: 'Она пахнет шерстяным носочком', ...src('VFLjQkjs1N8', 1504) });
def('p-sweater', { chapter: 'Глава 2 · Такояки', date: '17 декабря 2021',
  voice: 'На меня надели свитер. Соседи решили, что меня убивают. Почти угадали.',
  quote: 'Сиба-ину, друзья, как поросята, которых вот режут, вот так он может визжать! Все соседи, наверное, думают, что мы тут собаку убиваем, а мы всего лишь ему одежду примеряем… Смотрит как на предателя!', ...src('Ux9LFzOpUDU', 1218) });
def('p-poddelka', { chapter: 'Глава 2 · Такояки', date: '17 декабря 2021',
  voice: 'Я независимая собака. Просто очень соскучился. Три часа — это вечность.',
  quote: 'Чё ты так радуешься-то? Я тебя хвалила, что ты независимая собака… Поломалась моя сиба-ину, что-то подделочка какая-то! Подделка! Давайте мне нормальную сиба-ину!', ...src('Ux9LFzOpUDU', 668) });
def('p-takoyaki', { chapter: 'Глава 2 · Такояки', date: 'январь 2022',
  voice: 'Миланка назвала меня Такояки. Прилипло. И я уже не булочка с корицей, а целый батон.',
  quote: 'Миланка назвала Тоёку Такояки — так вот у меня приклеилось с тех пор', ...src('2jfiMTBTKt4', 296) });
def('p-wallpaper', { chapter: 'Глава 3 · Самурай', date: '11 апреля 2022',
  voice: 'Меня не взяли на дачу. Я оставил им открытку. На обоях.',
  quote: 'Обои… отомстил, козёл! … Пока папа дома заклеивает обои, Тоёку выгнали, да, он наказан', ...src('kzPk2q_jJvQ', 1197) });
def('p-creek', { chapter: 'Глава 3 · Самурай', date: '23 июня 2022',
  voice: 'Вода мокрая. Это возмутительно. Я городской парень.',
  quote: 'Городской парень, такой же как Ангелина, не может даже из ручья попить… намочил лапы, чуть не помер со страху', ...src('GAMgYACH4U0', 395) });
def('p-rock', { chapter: 'Глава 3 · Самурай', date: '27 августа 2022',
  voice: 'Первая гора. Съел салат. Нашёл лучшую кровать в мире — камень.',
  quote: 'Зачем кровать этой собаке — самый удобный камень в мире, дрыхнет!', ...src('jk5pG13IxJA', 1880) });
def('p-doghouse', { chapter: 'Глава 3 · Самурай', date: '28 сентября 2022',
  voice: 'Будка оказалась ничего. Я тут поживу.',
  quote: 'Ночью шёл дождь, он залез в эту будку с горем пополам, теперь не вылезает оттуда — то было не затащишь, теперь не вытащишь', ...src('cRGqXA2S9WM', 1252) });
def('p-car', { chapter: 'Глава 4 · Деревенская собачка', date: '19 июля 2023',
  voice: 'Дорогой дневник, про кожаное кресло мы говорить не будем.',
  quote: 'Опять его укачивает…', ...src('idWst4n_buI', 338) });
def('p-village', { chapter: 'Глава 4 · Деревенская собачка', date: '21 июля 2023',
  voice: 'Меня оставили на даче насовсем. Без привязи. С курочками.',
  quote: 'Тоёка наш сейчас там на даче один, ну с курочками… не привязываю ничего, он там гуляет, курочек сторожит. Тоёка совсем стал деревенской собачкой', ...src('iqFjDU_gZVM', 1190) });
def('p-net', { chapter: 'Глава 4 · Деревенская собачка', date: '19 июля 2023',
  voice: 'Оказывается, сетку вокруг дачи построили из-за меня.',
  quote: 'По факту вот эта сетка у нас сделана была исключительно из-за Тоёки… мне жалко его было привязывать к будке, мне хотелось, чтобы он бегал туда-сюда, гулял', ...src('idWst4n_buI', 785) });
def('p-raccoon', { chapter: 'Глава 4 · Деревенская собачка', date: 'лето 2023 · полтретьего ночи',
  voice: 'Ночью я дрался с привидением. Ну, или с енотом.',
  quote: 'Один раз Тоёка здесь сцепился с енотом… в полтретьего ночи… Тоёка орёт как резаный, и енот орёт… мне показалось, что Тоёка дерётся с каким-то привидением… на трясущихся ногах просто вышла и пошла их разнимать', ...src('cf8nBtFN1T0', 1197) });
def('p-hachiko', { chapter: 'Глава 4 · Деревенская собачка', date: '1 августа 2023',
  voice: 'Утром туман как молоко. Я сижу. Мне хорошо.',
  quote: 'Что там так романтично сидишь, как Хатико в тумане? Счастье ему здесь, конечно, раздолье! Где ещё так побегаешь в Корее? Нигде… здесь просто рай для животных', ...src('FnaZEwD2MmQ', 101) });
def('p-bread', { chapter: 'Глава 4 · Деревенская собачка', date: '31 октября 2023',
  voice: 'Мясо — это хорошо. Но хлебушек — святое. Половину съел, половину закопал.',
  quote: 'Он так любит хлебушек, друзья, просто какой-то пипец: дай ему на выбор кусок мяса и хлебушек — он схватит этот хлебушек и убежит… половину съест, а половину ходит по всему участку и закапывает', ...src('JtpQio2lWMM', 354) });
def('p-exile', { chapter: 'Глава 4 · Деревенская собачка', date: 'зима 2023–2024',
  voice: 'Я сплю в снегу, как лайка. А ещё я нашёл в сетке выход. Выход привёл меня… в квартиру.',
  quote: 'Тоёка, друзья, у нас сейчас живёт дома, потому что он научился убегать отсюда… просто зубами разгрызает, пролезает и убегает… привязывать я его не хочу, пришлось отвезти его домой', ...src('l6zInH0TSbQ', 1058) });
def('p-vzad', { chapter: 'Глава 4 · Деревенская собачка', date: '4 марта 2024',
  voice: 'Здесь жарко, сухо, и на мне ханбок. Отвезите меня взад.',
  quote: 'У него начали течь глаза, так как он привык к улице… Короче, ему дома хреново, нужно его срочно везти взад на дачу. Да: «Отвезите меня взад, мне здесь хреново, я тут сдохну! Мало того что жарко, так ещё одевают всякое!»', ...src('GFTfmdvyYF0', 751) });
def('p-home', { chapter: 'Глава 4 · Деревенская собачка', date: 'лето 2024',
  voice: 'Дорогой дневник, я дома.',
  quote: 'Сейчас его отвези домой — он ни одного дня, наверное, там не проживёт, с ума сойдёт в этих четырёх стенах', ...src('E19jympuKsc', 431) });
def('p-jindo', { chapter: 'Глава 5 · Акела', date: '2024',
  voice: 'Он был в два раза больше меня. Был.',
  quote: 'Недавно соседка приходила… чиндо… раза в два больше, чем Тоёка… он как волк себя ведёт', ...src('fYbR1LdmPpo', 185) });
def('p-hunter', { chapter: 'Глава 5 · Акела', date: 'ноябрь 2024',
  voice: 'Ночью к курятнику кто-то пришёл. Больше не придёт.',
  quote: 'Казалось бы, такая миленькая, хорошенькая сиба — и такая машина смерти!', ...src('fYbR1LdmPpo', 80) });
def('p-akela', { chapter: 'Глава 5 · Акела', date: 'ноябрь 2024',
  voice: 'Говорят, я Акела. Не спорю.',
  quote: 'Это не Тоека! Это целый Акелла! И он не промахивается. А уж на камне, так вообще вожак стаи волков на отдыхе.', who: 'из комментариев · 722 ♥ и сердечко от Оли', ...src('fYbR1LdmPpo') });
def('p-neutral', { chapter: 'Глава 6 · Таёшечкин', date: '8 апреля 2025',
  voice: 'Сначала я хотел его съесть. Потом мы вышли за ворота — и он оказался нормальный.',
  quote: 'Вышли за пределы участка — и всё, нет никакой агрессии… На нейтральной территории нужно собак знакомить.', ...src('ZhA5w71sZ5c', 2414) });
def('p-cups', { chapter: 'Глава 6 · Таёшечкин', date: '15 апреля 2025',
  voice: 'Старенький? Я? Я снова щенок.',
  quote: 'Ты же уже старенький, куда ты столько бегаешь? … Тоёка сам стал щенком… они вместе носятся, как кони', ...src('p7wuNp6saNs', 521) });
def('p-sibas', { chapter: 'Глава 6 · Таёшечкин', date: '12 мая 2025 · 5 утра',
  voice: 'Карабин был целый. Я тоже. Просто ушёл гулять.',
  quote: 'У нас сейчас 5:00 утра… Тоёка у нас вчера убежал… Замок целый, он не поломан… Удержать их невозможно. Они научатся летать, но они всё равно убегут. Это сибы.', ...src('yIEmrxLHLDY', 995) });
def('p-shlyalsya', { chapter: 'Глава 6 · Таёшечкин', date: '13 мая 2025',
  voice: 'Дорогой дневник, я гулял. Сутки. Не жалею.',
  quote: 'Здравствуйте. Ты где был? Шлялся сутки. Иди сюда, Тоёка. Иди мяско дам… Сейчас подойду — он убежит, кажется, опять привяжут…', ...src('yIEmrxLHLDY', 1317) });
def('p-tsar', { chapter: 'Глава 7 · Герой нашего времени', date: 'ноябрь 2025',
  voice: 'Мишу увезли жить в город. А я теперь царь.',
  quote: 'Булка на ножках! Ты же моя радость, ты моя безупречная собака, особенно в сравнении с другими… Никогда я не был таким царём!', ...src('ZaRHafqmUDM', 195) });
def('p-restaurant', { chapter: 'Глава 7 · Герой нашего времени', date: '13 ноября 2025',
  voice: 'Целую курицу? Я не убийца. Сделайте мне как в ресторане.',
  quote: 'Возможно, она выглядит для него слишком реалистично… Он говорит: «Я не убийца, Оля. Сделай мне, как в ресторане»… Ещё бы белую скатерть накрыли мне и на тарелочку положили', ...src('dpCkZmO_A0', 783) });
def('p-eggs', { chapter: 'Глава 7 · Герой нашего времени', date: 'январь 2026 · камера №2',
  voice: 'Это не кража. Это мой один процент за охрану (так сказали зрители, 588 ♥).',
  quote: 'За яйцами так ходит, как на фабрику, по расписанию', ...src('xk2jMhj89iw', 250) });
def('p-hen', { chapter: 'Глава 7 · Герой нашего времени', date: 'январь 2026',
  voice: 'Меня назвали рыжим жиртрестом. Потом посчитали кур: восемнадцать и одна утка. Все живы.',
  quote: 'Я думаю, что Тоёка эту курицу отбил… Камера не врала… Собака спасла. Ой, я не могу, я сейчас расплачусь, друзья. И моя Таёшечка спасла курицу!', ...src('xk2jMhj89iw', 905) });
def('p-duck', { chapter: 'Глава 7 · Герой нашего времени', date: '14 января 2026 · около 22:00',
  voice: 'Утку спас. Получил манты. Справедливо.',
  quote: 'Где герой нашего времени? Где моя героическая сиба? Ты единственный у нас не зря ешь корм!', ...src('v8iUtK3Zi_E', 524) });
def('p-king', { chapter: 'Глава 7 · Герой нашего времени', date: 'зима 2026',
  voice: 'Тёплый пол — это хорошо, когда он твой.',
  quote: 'Ему там как на печке… Я как король тут', ...src('xk2jMhj89iw', 575) });
def('p-fur', { chapter: 'Эпилог', date: '14 апреля 2026',
  voice: 'Моя шерсть теперь живёт в птичьих гнёздах. Я везде.',
  quote: 'Сезон линьки у Тоёки совпадает с сезоном гнездования у маленьких лесных птичек… Забирают вот эту его шерсть и вьют из неё гнёзда себе', ...src('4de8rthojA0', 2477) });
def('p-arrest', { chapter: 'Эпилог', date: '18 ноября 2026',
  voice: 'Появился какой-то Пушкин. Курица, собака или мышь — не ясно. А я арестован.',
  quote: 'Он на Пушкина смотрит как на какое-то недоразумение. Ты вообще что? Курица, собака, мышь. Ты что вообще такое?', ...src('hCNSLraDJXE', 1260) });
def('p-last', { chapter: 'Эпилог', date: '26 декабря 2026',
  voice: 'Дорогой дневник, гости уехали. Свобода!',
  quote: 'Вот так мы выглядим с Таёкой, когда гости уехали. Свобода!', ...src('4VbbDHtgptQ', 1496) });

/* ============ helpers ============ */
const PUP = 'toyoka-puppy-', AD = 'toyoka-adult-';
function puppyIdle(d) {
  if (d.busy) return; d.busy = true;
  const keep = d.name; d.pose(PUP + 'belly'); audio.yip();
  letter('неваляшка!', d.x, d.y - 120, { size: 28 });
  setTimeout(() => { d.pose(keep); d.busy = false; }, 1300);
}
function adultIdle(d) {
  if (d.busy) return; d.busy = true;
  d.add('wag'); d.hop(); audio.yip();
  letter(Math.random() < .5 ? '«собака сутулая»' : 'гладь ещё', d.x, d.y - d.h - 20, { size: 26 });
  setTimeout(() => { d.rm('wag'); d.busy = false; }, 1300);
}
async function walk(d, x, o = {}) { const pose = o.pose || (d.name.includes('puppy') ? PUP + 'walk' : AD + 'walk'); const back = o.back || d.name; d.pose(pose); await d.move(x, o); d.pose(back); }
async function follow(d, x, { speed = 480, pose = AD + 'run', back } = {}) {
  const dur = Math.abs(x - d.x) / speed * 1000;
  d.pose(pose);
  await Promise.all([d.move(x, { dur, anim: 'running' }), camCenter(x, dur, 'linear')]);
  if (back) d.pose(back);
}
/* stubborn Shiba: sits and won't go until offered a treat */
async function stubborn(d, side = -1) {
  const keep = d.name;
  d.pose(d.name.includes('puppy') ? PUP + 'sit' : AD + 'sit');
  letter('не пойду', d.x, d.y - d.h - 10, { size: 26 });
  await toyo('Не пойду. Я сиба.', { ms: 1800 });
  const hx = d.x + side * 150;
  const hand = actor('olga-hand', { x: hx, y: d.y - 40, z: 15 });
  const tr = actor('treat', { x: hx + 40, y: d.y - 70, z: 16 });
  await olga('Собаки слушаются только тех, у кого есть вкусняшки', { ms: 1800 });
  await gTap({ at: tr, text: 'Дай вкусняшку', radius: 70 });
  await walk(d, hx + 60, { speed: 300 });
  tr.remove(); audio.munch(); letter('ням', d.x, d.y - d.h, { size: 26 });
  await sleep(500); await hand.fade(false, 400); hand.remove();
  d.pose(keep);
}
function night(on, tint = on ? 'night' : '') {
  const fr = $('#frame');
  if (on) { addLayer('night', 1); fr.style.backgroundColor = '#1a2744'; }
  else { window.G.removeLayer('night'); fr.style.backgroundColor = '#8fbadb'; }
  setTint(tint);
}
function chapterDone(n) { const s = store.get(); if ((s.chapter || -1) < n) store.patch({ chapter: n }); }

/* ============ PROLOGUE ============ */
async function prologue() {
  await seal({ n: 0, title: 'Та самая ночь', stamp: 'Дорогой дневник', years: 'сентябрь 2022', sub: 'Каждый дневник с чего-то начинается. Этот — со стыда.' });
  scene({ bg: 'dacha', layers: ['night', 'dacha-2022'], sky: '#1a2744', tintName: 'night' });
  await camCenter(1200, 0);
  audio.ambient('fire');
  const fire = actor('campfire', { x: 1185, z: 6, scale: .8 });
  const dancers = actor('dancers', { x: 1055, z: 7, scale: .55 }); dancers.add('walking');
  const dh = actor('doghouse-2022', { x: 1385, z: 5, scale: .8 });
  const dog = actor(AD + 'sit', { x: 1300, z: 8, flip: true, scale: .8 });
  setIdle(dog, adultIdle);
  await sleep(800);
  letter('♪', 1030, 330, { size: 40 }); letter('♫', 1090, 310, { size: 36 });
  await sleep(1200);
  letter('…', dog.x, dog.y - dog.h - 10, { size: 40 });
  await toyo('Дорогой дневник…', { ms: 2000 });
  await page(P['p-dance']);
  audio.stopAll();
}

/* ============ CHAPTER 1 ============ */
async function ch1() {
  await seal({ n: 1, title: 'Шерстяной носочек', stamp: 'Носочек', years: 'декабрь 2021', sub: 'Из Японии — в корейский дом с лестницей и котом.' });
  // outside, in the rain: the night he came home
  scene({ bg: 'home-outside' });
  audio.ambient('rain'); rain(true);
  await camCenter(560, 0);
  const gelik = actor('gelik-back', { x: 455, z: 6 }); gelik.add('shake');
  const pup0 = actor(PUP + 'stand', { x: 530, z: 9 }); setIdle(pup0, puppyIdle);
  await toyo('Дорогой дневник. Меня везли ночью, под дождём.');
  await toyo('Девочка плакала от счастья. Я — нет. Я сиба.');
  gelik.rm('shake');
  await walk(pup0, 615, { speed: 140 });
  letter('мой новый дом?', 615, 360, { size: 26 });
  await sleep(900);
  await Promise.all([pup0.fade(false, 600), gelik.fade(false, 600)]);
  rain(false); audio.ambient('room');

  // inside
  scene({ bg: 'home' });
  await camCenter(400, 0);
  const pen = actor('playpen', { x: 470, z: 7 });
  const pup = actor(PUP + 'stand', { x: 470, z: 9 });
  setIdle(pup, puppyIdle);
  await olga('Наотрез отказывается сидеть, смысла в этом вольере нет');
  pup.pose(PUP + 'walk'); await pup.move(560, { dur: 600 }); pup.pose(PUP + 'stand');
  letter('не хочу в манеж', 520, 380, { size: 26 });
  await sleep(600);
  pen.fade(false, 800).then(() => pen.remove());

  // moment 1: the stairs
  const chimin = actor('chimin-shocked', { x: 930, y: 262, z: 5 });
  await camCenter(790, 900);
  label('');
  const steps = [[650, 520], [705, 472], [760, 424], [815, 376], [870, 328]];
  pup.pose(PUP + 'stand'); await walk(pup, 630, { speed: 200 });
  await gTap({ at: { x: 700, y: 440 }, times: steps.length, text: 'Карабкайся! (нажимай)', onTap: async i => {
    pup.pose(PUP + 'climb'); const [x, y] = steps[i]; await pup.move(x + 30, { y, dur: 260, anim: '' }); audio.yip();
    if (i === 2) letter('ой', pup.x, pup.y - 120, { size: 24 });
  } });
  chimin.hop(); audio.chime(); letter('?!', 930, 150, { size: 44 });
  await olga('Ты что, это собака на лестницу? Ты ж не кошка!', { ms: 2600 });
  // and down like a ball
  pup.pose(PUP + 'belly'); await pup.move(640, { y: GROUND, dur: 700, anim: '' }); pup.pose(PUP + 'sit');
  letter('как шарик', 640, 400, { size: 26 });
  await page(P['p-stairs']);

  // moment 2: pee pad
  await camCenter(520, 800);
  const pad = actor('pee-pad', { x: 420, z: 4 });
  pup.pose(PUP + 'stand');
  await toyo('Так. Где тут у вас туалет?');
  await gDrag({ who: pup, to: { x: 420, y: GROUND }, text: 'Отведи на пелёнку', axis: 'x' });
  pup.pose(PUP + 'sit'); sparkle(420, 450); audio.chime();
  letter('с первого раза!', 420, 360, { size: 28 });
  await sleep(900);
  await page(P['p-pad']);
  audio.stopAll(); chapterDone(1);
}

/* ============ CHAPTER 2 ============ */
async function ch2() {
  await seal({ n: 2, title: 'Такояки', stamp: 'Такояки', years: 'декабрь 2021 — январь 2022', sub: 'Свитер, старушка Ева и кормушка, которая врёт.' });
  scene({ bg: 'home' });
  audio.ambient('room');
  await camTo(80, 0);
  const pup = actor(PUP + 'stand', { x: 380, z: 9 }); setIdle(pup, puppyIdle);
  const legs = actor('olga-legs', { x: 250, z: 8 });

  // moment 1: the sweater
  await toyo('Это что? Это мне? Это… свитер?', { ms: 1800 });
  pup.pose(PUP + 'scream');
  let shown = 0;
  await gHold({ at: pup, ms: 1800, text: 'Держи — и ори!', onStart: () => { pup.add('shake'); audio.scream(1.2); },
    onStop: () => pup.rm('shake'),
    onProgress: (p, down) => { if (down && p > shown + .22) { shown = p; letter('А-А-А-А!', pup.x + (Math.random() * 80 - 40), pup.y - 150 - p * 60, { size: 28 + p * 30 }); audio.scream(.5); } } });
  pup.rm('shake'); pup.pose(PUP + 'sit');
  await olga('Все соседи, наверное, думают, что мы тут собаку убиваем, а мы всего лишь ему одежду примеряем…', { ms: 3200 });
  await page(P['p-sweater']);

  // moment 2: three hours alone → «Подделка!»
  await legs.move(-100, { dur: 900 }); legs.flip(false);
  await toyo('Ушла. Я независимый. Мне всё равно…', { ms: 1800 });
  await say('', 'Три часа спустя…');
  await legs.move(220, { dur: 900 });
  pup.pose(PUP + 'greet'); pup.add('wag');
  await gTap({ at: pup, times: 8, text: 'Радуйся! (жми быстро)', onTap: async () => { pup.hop(); audio.yip(); letter(['!', 'ура!', '♥', 'ты пришла!'][Math.floor(Math.random() * 4)], pup.x + Math.random() * 60 - 30, pup.y - 130, { size: 28 }); } });
  pup.rm('wag');
  await olga('Чё ты так радуешься-то? Я тебя хвалила, что ты независимая собака…', { ms: 2600 });
  await olga('Подделка! Давайте мне нормальную сиба-ину!', { ms: 2400 });
  pup.pose(PUP + 'sit');
  await page(P['p-poddelka']);

  // links: the feeder, then Ева's bowl
  await legs.fade(false, 300); legs.remove();
  await camCenter(470, 600);
  const feeder = actor('feeder', { x: 560, z: 6 });
  await walk(pup, 470, { speed: 200, back: PUP + 'sit' });
  audio.voice(); await say('Кормушка', 'Тоёка, иди бегом есть!', { ms: 1700 });
  pup.add('tilt'); letter('…а еда?', pup.x, pup.y - 130, { size: 26 }); await sleep(1300); pup.rm('tilt');
  feeder.remove();
  const acana = actor('bowl-acana', { x: 330, z: 6 });
  const evaBowl = actor('bowl-eva', { x: 640, z: 6 });
  const eva = actor('eva', { x: 700, z: 7, flip: true });
  await camCenter(520, 600);
  await walk(pup, 360, { speed: 200 });
  letter('дорогое… фу', 330, 380, { size: 24 }); await sleep(900);
  await walk(pup, 590, { speed: 220 });
  eva.hop(); await eva.move(900, { dur: 700 });
  audio.munch(); letter('хрум', 630, 420, { size: 26 });
  await toyo('Своя еда — дорогая. Чужая — вкуснее.', { ms: 2000 });
  [acana, evaBowl, eva].forEach(a => a.remove());
  pup.pose(PUP + 'sit');
  await page(P['p-takoyaki']);
  audio.stopAll(); chapterDone(2);
}

/* ============ CHAPTER 3 ============ */
async function ch3() {
  await seal({ n: 3, title: 'Самурай', stamp: 'Самурай', years: '2022', sub: '«Ссыкунишка, потому что самурай» — Оля, апрель 2022.' });
  scene({ bg: 'home' });
  audio.ambient('room');
  await camTo(150, 0);
  const dog = actor(AD + 'stand', { x: 520, z: 9, scale: .9 }); setIdle(dog, adultIdle);
  const legs = actor('olga-legs', { x: 300, z: 8 });

  // moment 1: wallpaper
  await legs.move(-120, { dur: 1100 }); legs.remove();
  await toyo('Они уехали на дачу. Без меня. Ну ладно.', { ms: 2000 });
  const wall = { x: 380, y: 360 };
  await walk(dog, 470, { speed: 200, back: AD + 'stand' }); dog.flip(true);
  await gSwipe({ dir: 'down', times: 3, at: wall, text: 'Отомсти обоям (смахни вниз)', onSwipe: async () => { dust(wall.x, 470, 700); letter('хрр!', wall.x + Math.random() * 60 - 30, 330, { size: 30 }); await sleep(250); } });
  actor('wallpaper-torn', { x: 380, z: 5 });
  dog.flip(false);
  await sleep(500);
  const legs2 = actor('olga-legs', { x: -80, z: 8 }); await legs2.move(220, { dur: 1000 });
  await olga('Обои… отомстил, козёл!', { ms: 2000 });
  await page(P['p-wallpaper']);

  // link: the creek (city boy)
  scene({ bg: 'dacha' });
  audio.ambient('day');
  await camCenter(1640, 0);
  const d2 = actor(AD + 'walk', { x: 1480, z: 9, scale: .9 }); setIdle(d2, adultIdle);
  await d2.move(1640, { dur: 900 }); d2.pose(AD + 'stand');
  letter('плюх', 1700, 470, { size: 26 }); audio.yip();
  d2.hop(); await d2.move(1540, { dur: 300, face: false, anim: '' });
  letter('МОКРО!!', 1560, 330, { size: 36 });
  await olga('Городской парень… намочил лапы, чуть не помер со страху', { ms: 2600 });
  await page(P['p-creek']);

  // link: August on the mountain (+ the stubborn Shiba)
  addLayer('dacha-2022', 2);
  await camCenter(700, 1400);
  d2.pose(AD + 'walk'); d2.flip(true); d2.place(cam.x + viewW() + 60, GROUND); await d2.move(820, { dur: 1200 }); d2.pose(AD + 'stand');
  await stubborn(d2, -1);
  await walk(d2, 540, { speed: 260 });
  dust(530, GROUND, 900); letter('копать!', 540, 380, { size: 28 }); await sleep(900);
  camCenter(860, 1100); d2.pose(AD + 'walk'); await d2.move(905, { y: 432, dur: 1100 });
  d2.pose(AD + 'lie'); letter('z z z', 930, 300, { size: 30 });
  await olga('Зачем кровать этой собаке — самый удобный камень в мире, дрыхнет!', { ms: 2600 });
  await page(P['p-rock']);

  // moment 2: September rain → the doghouse
  rain(true); setTint('rain'); audio.ambient('rain');
  camCenter(750, 800);
  const dh = actor('doghouse-2022', { x: 640, z: 6 });
  d2.pose(AD + 'stand'); await d2.move(860, { y: GROUND, dur: 700 }); d2.add('shake');
  letter('бр-р-р', d2.x, d2.y - 180, { size: 28 });
  await sleep(600); d2.rm('shake');
  await gDrag({ who: d2, to: { x: 640, y: GROUND }, text: 'Спрячь его в будку', axis: 'x' });
  await d2.fade(false, 400);
  letter('не выйду', 640, 330, { size: 30 });
  await sleep(1000);
  await olga('То было не затащишь, теперь не вытащишь', { ms: 2200 });
  await page(P['p-doghouse']);
  // back to that night
  rain(false); night(true); audio.ambient('fire');
  actor('campfire', { x: 1060, z: 6, scale: .8 }); const dn = actor('dancers', { x: 940, z: 7, scale: .55 }); dn.add('walking');
  await camCenter(830, 1400);
  d2.place(730, GROUND); d2.pose(AD + 'sit'); d2.flip(false); d2.fade(true, 400);
  letter('…', 730, 330, { size: 44 });
  await toyo('А потом они начали танцевать. Дальше ты знаешь.', { ms: 2600 });
  audio.stopAll(); chapterDone(3);
}

/* ============ CHAPTER 4 — the heart ============ */
async function ch4() {
  await seal({ n: 4, title: 'Совсем деревенская собачка', stamp: 'Деревенская', years: 'июль 2023 — лето 2024', sub: 'Глава про дом.' });

  // 1. the narrow car
  scene({ bg: null, width: 430, zoom: 1, sky: '#efe4d2' });
  const out1 = addLayer('car-outside', 0, { x: 0 }), out2 = addLayer('car-outside', 0, { x: 1600 });
  [out1, out2].forEach(o => { o.style.transition = 'none'; });
  let ox = 0, rolling = true;
  (function roll() { if (!rolling) return; ox -= 4; if (ox <= -1600) ox = 0; out1.style.transform = `translateX(${ox}px)`; out2.style.transform = `translateX(${ox}px)`; requestAnimationFrame(roll); })();
  addLayer('car', 2);
  await frameWidth(64, 900);
  await camCenter(215, 0);
  audio.ambient('car');
  await camCenter(215, 0);
  const dog = actor(AD + 'sit', { x: 215, y: 470, z: 5, scale: .9 }); setIdle(dog, adultIdle);
  dog.add('shake'); letter('укачивает…', 215, 250, { size: 28, color: '#4f7f63' });
  await olga('Опять его укачивает…', { ms: 1800 });
  await gTap({ at: { x: 215, y: 230 }, times: 3, text: 'Высунь нос в окно (3 раза)', onTap: async i => {
    dog.rm('shake'); dog.pose(AD + 'nose'); audio.swish(); letter('ф-ф-ф', 300, 200, { size: 26 }); await sleep(900); dog.pose(AD + 'sit'); if (i < 2) dog.add('shake');
  } });
  dog.rm('shake');
  await page(P['p-car']);
  rolling = false;

  // 2. the wide dacha
  scene({ bg: 'dacha', layers: ['dacha-netting'], zoom: 1.35 });
  await camCenter(200, 0);
  await frameWidth(100, 1000);
  audio.ambient('day');
  const d = actor(AD + 'stand', { x: 170, z: 9 }); setIdle(d, adultIdle);
  await sleep(400);
  await zoomTo(.72, 2200, 700);
  await follow(d, 760, { speed: 380, back: AD + 'stand' });
  letter('раздолье', 760, 300, { size: 34 });
  await page(P['p-village']);
  await page(P['p-net']);

  // night: the 2:30 am fight
  await zoomTo(.85, 900, 1150);
  night(true); audio.ambient('night');
  d.pose(AD + 'sit'); d.place(1000, GROUND); await camCenter(1150, 400);
  letter('шурх…', 1330, 470, { size: 26 });
  d.pose(AD + 'charge');
  await gHold({ at: { x: 1300, y: 450 }, ms: 1300, text: 'Держи — в атаку!', onStart: () => audio.growl() });
  await d.move(1300, { dur: 500, anim: 'running' }); d.el.style.opacity = 0;
  const cloud = dust(1300, GROUND, 4200);
  for (let i = 0; i < 4; i++) { letter(i % 2 ? 'И-И-И!' : 'А-А-А!', 1300 + (i % 2 ? 60 : -60), 360 - i * 12, { size: 34 }); audio.scream(.35); await sleep(450); }
  const torch = fxEl('torch'); const tp = window.G.toScreen(1000, 420); torch.style.left = (tp.x) + 'px'; torch.style.top = tp.y + 'px';
  const legs = actor('olga-legs', { x: 880, z: 8 }); await legs.move(1180, { dur: 1300 });
  const tp2 = window.G.toScreen(1300, 450); torch.style.left = tp2.x + 'px'; torch.style.top = tp2.y + 'px';
  await sleep(700);
  const rac = actor('raccoon-dog', { x: 1330, z: 9 }); d.el.style.opacity = 1; d.pose(AD + 'sit'); d.place(1230, GROUND);
  rac.move(1900, { dur: 900, anim: 'running' });
  await sleep(900); torch.remove(); await legs.move(800, { dur: 900 }); legs.remove();
  await page(P['p-raccoon']);

  // dawn fog
  night(false, 'fog'); audio.ambient('wind');
  d.place(640, GROUND); d.pose(AD + 'sit'); await camCenter(640, 1200);
  await olga('Что там так романтично сидишь, как Хатико в тумане?', { ms: 2600 });
  await olga('Счастье ему здесь, конечно, раздолье!', { ms: 2200 });
  await page(P['p-hachiko']);

  // 3. October: meat or bread (canon wins)
  setTint(''); addLayer('dacha-autumn', 2);
  audio.ambient('day');
  d.pose(AD + 'stand'); d.place(420, GROUND); await camCenter(560, 800);
  const meat = actor('meat', { x: 560, z: 7 }), bread = actor('bread', { x: 720, z: 7 });
  await toyo('Мясо или хлебушек? Сложный выбор. (Нет.)', { ms: 2000 });
  const pick = await gChoose({ options: [meat, bread], text: 'Что ему дать?' });
  if (pick === 0) { await walk(d, 510); letter('…не, не то', 560, 380, { size: 26 }); await sleep(800); }
  await walk(d, 680);
  bread.remove(); d.pose(AD + 'carry'); letter('хлебушек!', d.x, d.y - 190, { size: 30 });
  await d.move(420, { dur: 1000, anim: 'walking' });
  dust(390, GROUND, 900); await sleep(900);
  actor('dug-hole', { x: 390, z: 6 }); d.pose(AD + 'stand');
  letter('на зиму', 390, 380, { size: 26 });
  await page(P['p-bread']);
  meat.remove();

  // 4. winter → the apartment
  window.G.removeLayer('dacha-autumn'); addLayer('dacha-snow', 3); snowfall(true); audio.ambient('wind');
  await olga('Он как лайка, они холода не боятся, в снегу могут спать без проблем', { ms: 2600 });
  d.pose(AD + 'lie');
  await toyo('Тот самый городской парень, который боялся ручья. Теперь сплю в снегу.');
  d.pose(AD + 'run'); await d.move(420, { y: 430, dur: 380, anim: '' }); await d.move(520, { y: 380, dur: 300, anim: '' }); d.fade(false, 300);
  letter('прыг!', 470, 320, { size: 34 });
  await olga('Он через верх перепрыгивает и всё… вот скотобаза!', { ms: 2200 });
  letter('хрум-хрум', 900, 420, { size: 30 }); dust(900, 500, 900); await sleep(1000);
  await page(P['p-exile']);
  snowfall(false);

  scene({ bg: 'apartment', tintName: 'warm', zoom: 1 });
  await frameWidth(74, 1600, true);
  await camCenter(215, 0);
  audio.ambient('room');
  const a = actor(AD + 'stand', { x: 215, z: 9 }); setIdle(a, adultIdle);
  letter('жарко…', 215, 260, { size: 30 });
  const lookUp = async () => { a.flip(false); a.pose(AD + 'nose'); await a.move(215, { dur: 500 }); letter('горы…', 215, 150, { size: 26, color: '#2c3e63' }); await sleep(1100); a.pose(AD + 'stand'); };
  await gTapAll({ text: 'Обнюхай квартиру', targets: [
    { x: 290, y: 540, r: 50, onTap: async () => { await walk(a, 280); letter('пол горячий!', 280, 420, { size: 26 }); await sleep(700); await lookUp(); } },
    { x: 95, y: 500, r: 45, onTap: async () => { await walk(a, 140); letter('вода тёплая…', 140, 400, { size: 26 }); await sleep(700); await lookUp(); } },
    { x: 215, y: 200, r: 60, onTap: async () => { await lookUp(); } },
  ] });
  await camCenter(215, 400); a.place(215, GROUND); a.flip(false);
  a.pose(AD + 'hanbok'); letter('ханбок?!', 215, 300, { size: 36 });
  await gSwipe({ dir: 'any', times: 3, at: a, text: 'Стряхни ханбок!', onSwipe: async i => { a.add('shake'); audio.yip(); await sleep(450); a.rm('shake'); letter(i < 2 ? 'не снимается!' : 'ну и ладно…', 215 + (i - 1) * 40, 300, { size: 26 }); } });
  await olga('Отвезите меня взад, мне здесь хреново, я тут сдохну! Мало того что жарко, так ещё одевают всякое!', { ms: 4200 });
  await page(P['p-vzad']);

  // 5. summer 2024: home
  scene({ bg: 'dacha', layers: ['dacha-metal'], zoom: 1.2 });
  await camCenter(230, 0);
  await frameWidth(100, 1800, false);
  audio.ambient('day');
  const h = actor(AD + 'stand', { x: 300, z: 9 }); setIdle(h, adultIdle);
  const hand = actor('olga-hand', { x: 200, y: GROUND - 90, z: 12 }), clasp = actor('clasp', { x: 270, y: GROUND - 100, z: 13 });
  await say('', 'Калитка закрыта. Поводок отстёгнут.');
  await clasp.move(270, { y: GROUND + 10, dur: 400, anim: '' }); clasp.remove(); await hand.fade(false, 400); hand.remove();
  await gSwipe({ dir: 'right', at: h, text: 'Беги! (смахни вправо)' });
  audio.tune('run');
  await zoomTo(.9, 600, h.x);
  const words = ['раздолье!', 'свобода!', '♥', 'моё!'];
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
  await seal({ n: 5, title: 'Акела', stamp: 'Акела', years: 'июль — ноябрь 2024', sub: 'Охотник. Охранник. «Машина смерти».' });
  scene({ bg: 'dacha', layers: ['dacha-metal'] });
  audio.ambient('day');
  await camCenter(600, 0);
  const d = actor(AD + 'eat', { x: 600, z: 9 }); setIdle(d, adultIdle);
  const bones = actor('bones', { x: 660, z: 8 });
  letter('35°', 420, 160, { size: 34, rot: 0 }); letter('хрусть', 640, 380, { size: 28 }); audio.munch();
  await olga('Летом я ему даю прямо такие замороженные кости, и он их с удовольствием как мороженку ест', { ms: 3000 });
  bones.remove(); d.pose(AD + 'stand');
  await stubborn(d, 1);

  // moment 1: the Jindo
  const jindo = actor('jindo', { x: cam.x - 60, z: 8 });
  await jindo.move(cam.x + 140, { dur: 1100 });
  letter('?!', jindo.x, jindo.y - 240, { size: 40 });
  d.flip(true); d.pose(AD + 'charge');
  let barks = 0;
  await gHold({ at: d, ms: 1600, text: 'Держи — прогони его!', onProgress: (p, down) => { if (down && p > barks * .25) { barks++; audio.bark(); letter('ГАВ!', d.x - 60, d.y - 190, { size: 30 + p * 16 }); } } });
  jindo.flip(true); d.pose(AD + 'run');
  await Promise.all([jindo.move(cam.x - 220, { dur: 900, anim: 'running' }), d.move(cam.x + 120, { dur: 900, anim: 'running' })]);
  jindo.remove(); d.flip(false); d.pose(AD + 'sit');
  await olga('Раза в два больше, чем Тоёка… Он как волк себя ведёт', { ms: 2400 });
  await page(P['p-jindo']);

  // moment 2: November night at the coop
  night(true); audio.ambient('night');
  const hens = [actor('hen-black', { x: 1560, z: 6 }), actor('hen-brown', { x: 1630, z: 6 })];
  d.place(1250, GROUND); await camCenter(1450, 1000);
  const spot = { x: 1470, y: 480 };
  letter('шурх', spot.x, spot.y - 30, { size: 26 });
  await gTap({ at: spot, text: 'Где шуршит? Нажми', radius: 70 });
  d.pose(AD + 'charge'); audio.bark();
  await d.move(spot.x, { dur: 450, anim: 'running' });
  dust(spot.x, GROUND, 1300); letter('ГР-Р!', spot.x, 350, { size: 34 }); await sleep(1100);
  const rac = actor('raccoon-dog', { x: spot.x + 60, z: 9 }); rac.move(1950, { dur: 800, anim: 'running' });
  await sleep(800); rac.remove(); d.pose(AD + 'sit');
  hens.forEach(hh => hh.hop());
  await olga('Казалось бы, такая миленькая, хорошенькая сиба — и такая машина смерти!', { ms: 2800 });
  await page(P['p-hunter']);
  hens.forEach(hh => hh.remove());

  // closing pose: the boulder at dawn
  night(false, 'dawn'); audio.ambient('wind');
  d.place(905, 432); d.pose(AD + 'lie'); d.flip(false);
  await camCenter(905, 1400);
  await zoomTo(1.25, 1600, 905);
  letter('Акела', 905, 250, { size: 54, rot: -4, stay: true });
  await olga('Гордость распирает, что у меня такой охотник вырос, охотник такой, охранник', { ms: 3000 });
  await page(P['p-akela']);
  audio.stopAll(); chapterDone(5);
}

/* ============ CHAPTER 6 ============ */
async function ch6() {
  await seal({ n: 6, title: 'Таёшечкин', stamp: 'Таёшечкин', years: 'ноябрь 2024 — май 2025', sub: 'Младший брат. И одни сутки свободы.' });
  scene({ bg: 'home' });
  audio.ambient('room'); await camTo(100, 0);
  const vp = actor('valera-puppy', { x: 420, z: 8 }); vp.add('wag');
  await olga('Я сказала, что Тоёке не помешал бы друг на даче, потому что пёс он у нас очень общительный и постоянно убегает с участка… Да это же Валера!', { ms: 4200 });
  await toyo('(Где-то в городе меня ждёт брат. Пока я об этом не знаю.)', { ms: 2400 });

  // moment 1: neutral ground
  scene({ bg: 'dacha', layers: ['dacha-metal'] });
  audio.ambient('day'); await camTo(60, 0);
  const d = actor(AD + 'stand', { x: 430, z: 9 }); setIdle(d, adultIdle);
  const v = actor('valera', { x: 300, z: 8, scale: .78 }); v.add('shake');
  d.flip(true); d.pose(AD + 'charge'); audio.growl(); letter('Р-р-р', 380, 340, { size: 32 });
  await toyo('Это ещё кто? Это МОЯ дача.', { ms: 1800 });
  await gDrag({ who: d, to: { x: 120, y: GROUND }, text: 'Выведи за калитку', axis: 'x' });
  v.rm('shake'); await v.move(40, { dur: 700 });
  d.pose(AD + 'walk'); d.flip(false); v.flip(false);
  letter('…а, нормальный', 90, 330, { size: 26 });
  await Promise.all([d.move(420, { dur: 2200, anim: 'walking' }), v.move(330, { dur: 2200, anim: 'walking' })]);
  d.pose(AD + 'stand');
  await olga('Вышли за пределы участка — и всё, нет никакой агрессии…', { ms: 2400 });
  await page(P['p-neutral']);

  // link: the cups
  const cups = actor('cups', { x: 620, z: 7 });
  await camCenter(640, 800);
  for (let i = 0; i < 2; i++) {
    d.pose(AD + 'run'); v.add('running');
    await Promise.all([d.move(820, { dur: 700, anim: 'running' }), v.move(760, { dur: 700 })]);
    letter('как кони!', 780, 330, { size: 30 });
    await Promise.all([d.move(450, { dur: 800, anim: 'running' }), v.move(530, { dur: 800 })]);
  }
  v.rm('running'); d.pose(AD + 'stand');
  letter('ВАЛЕРА-а-а… а-а…', 650, 160, { size: 28, rot: 0 });
  await olga('Когда соседи здесь — он у нас Миша, а когда соседей нет — у нас Валера на всю округу', { ms: 3000 });
  await page(P['p-cups']);
  cups.remove(); v.remove();

  // moment 2: the clasp
  scene({ bg: 'dacha', layers: ['dacha-construction', 'night'], sky: '#1a2744', tintName: 'night' });
  audio.ambient('night'); await camCenter(600, 0);
  const e = actor(AD + 'sit', { x: 600, z: 9 }); setIdle(e, adultIdle);
  const clasp = actor('clasp', { x: 545, y: GROUND - 100, z: 10 });
  await stubborn(e, 1);
  e.pose(AD + 'sit'); e.place(600, GROUND);
  await toyo('Забора нет. Стройка. Карабин… интересный.', { ms: 2000 });
  await gSwipe({ dir: 'any', times: 2, at: clasp, text: 'Выскользни из карабина', onSwipe: async i => { clasp.add('shake'); audio.swish(); await sleep(400); clasp.rm('shake'); letter(i ? 'щёлк!' : 'хм…', 560, 360, { size: 28 }); } });
  await clasp.move(545, { y: GROUND + 4, dur: 300, anim: '' });
  e.pose(AD + 'run'); e.flip(true); await e.move(-150, { dur: 1300, anim: 'running' });
  night(false, 'dawn');
  const legs = actor('olga-legs', { x: 380, z: 8 }); legs.add('walking');
  letter('5:00', 300, 150, { size: 36, rot: 0, stay: true });
  await olga('У нас сейчас 5:00 утра… Тоёка у нас вчера убежал… Замок целый, он не поломан…', { ms: 3000 });
  await olga('Удержать их невозможно. Они научатся летать, но они всё равно убегут. Это сибы.', { ms: 3400 });
  legs.rm('walking');
  await page(P['p-sibas']);

  // the return: keep your distance
  setTint(''); legs.remove();
  const hand = actor('olga-hand', { x: 640, y: GROUND - 60, z: 12, flip: true });
  const meat = actor('meat', { x: 600, y: GROUND - 82, z: 13 });
  e.place(cam.x - 100, GROUND); e.pose(AD + 'walk'); e.flip(false);
  await e.move(cam.x + 80, { dur: 1100 }); e.pose(AD + 'stand');
  await olga('Здравствуйте. Ты где был? Шлялся сутки.', { ms: 2200 });
  const stepsTo = [330, 400, 450, 490];
  await gTap({ at: { x: 600, y: 420 }, times: 4, text: 'Подходи… осторожно (4 шага)', onTap: async i => {
    e.pose(AD + 'walk'); await e.move(stepsTo[i], { dur: 450 }); e.pose(AD + 'stand');
    if (i === 1) { letter('…опять привяжут?', e.x, e.y - 180, { size: 24 }); await sleep(500); }
  } });
  meat.remove(); audio.munch(); letter('ням', 560, 360, { size: 28 });
  await olga('Иди сюда, Тоёка. Иди мяско дам… Пришёл, молодец.', { ms: 2600 });
  await page(P['p-shlyalsya']);
  audio.stopAll(); chapterDone(6);
}

/* ============ CHAPTER 7 ============ */
async function ch7() {
  await seal({ n: 7, title: 'Герой нашего времени', stamp: 'Герой', years: 'октябрь 2025 — январь 2026', sub: 'Дачный детектив.' });
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-autumn'] });
  audio.ambient('day'); await camCenter(1150, 0);
  const d = actor(AD + 'sit', { x: 1100, z: 9 }); setIdle(d, adultIdle);
  const nos = actor('nosik', { x: 1320, z: 8 });
  await olga('В общем, Миша у нас будет жить дома.', { ms: 2000 });
  await olga('Булка на ножках! Ты же моя радость, ты моя безупречная собака…', { ms: 2600 });
  await page(P['p-tsar']);

  // moment 1: «как в ресторане»
  const chick = actor('chicken-whole', { x: 960, z: 7 });
  d.pose(AD + 'sit'); d.flip(true);
  await toyo('Это… целая курица. Она на меня смотрит.', { ms: 2000 });
  await gDontTouch({ ms: 3000, at: chick, text: 'Не трогай — он не будет', onTouch: () => { letter('я не убийца, Оля', d.x, d.y - 190, { size: 24 }); } });
  await olga('Он говорит: «Я не убийца, Оля. Сделай мне, как в ресторане».', { ms: 2800 });
  chick.pose('chicken-chopped'); sparkle(960, 470, 5);
  d.pose(AD + 'nose'); letter('вороны?', d.x, d.y - 210, { size: 26 }); await sleep(1200);
  await gTap({ at: chick, text: 'Теперь можно. Ешь', radius: 80 });
  d.pose(AD + 'eat'); await d.move(1010, { dur: 300, face: false }); audio.munch(); letter('кушает, а не жрёт', 1000, 360, { size: 24 });
  await sleep(900); chick.remove();
  await page(P['p-restaurant']);

  // moment 2: the cameras
  window.G.removeLayer('dacha-autumn');
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'night'], sky: '#1a2744', cctv: true });
  audio.ambient('night'); await camCenter(1450, 0);
  const shells = actor('eggshells', { x: 1340, z: 6 });
  const n2 = actor('nosik', { x: 1270, z: 7 });
  await olga('Я вот столько нашла здесь скорлупы… Может, с собакой на пару они здесь яйца жрут.', { ms: 3000 });
  const thief = actor(AD + 'walk', { x: 1260, z: 9 });
  await thief.move(1600, { dur: 1400 }); thief.flip(true);
  const egg = actor('egg', { x: 1560, y: GROUND - 115, z: 10 });
  await Promise.all([thief.move(1290, { dur: 1400 }), egg.move(1250, { y: GROUND - 115, dur: 1400, anim: '' })]);
  egg.remove(); audio.munch();
  await olga('За яйцами так ходит, как на фабрику, по расписанию');
  await page(P['p-eggs']);
  // the hen
  thief.pose(AD + 'sit'); thief.flip(false);
  const hen = actor('hen-black', { x: 1620, z: 8 });
  const cat = actor('wild-cat', { x: 1760, z: 9, flip: true });
  await cat.move(1650, { dur: 500 }); hen.add('shake'); letter('КО-КО!', 1620, 380, { size: 30 });
  await gHold({ at: thief, ms: 1200, text: 'Держи — спасай курицу!', onStart: () => audio.bark() });
  thief.pose(AD + 'run'); await thief.move(1900, { dur: 700, anim: 'running' });
  cat.flip(false); dust(1700, GROUND, 900);
  await cat.move(2000, { dur: 600, anim: 'running' }); hen.rm('shake'); hen.hop();
  letter('(за кадром)', 1650, 250, { size: 22, rot: 0 });
  await sleep(700);
  await olga('Э, рыжий жиртрест!', { ms: 1600 });
  // the ledger
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026'] });
  audio.ambient('day'); await camCenter(1150, 0);
  const led = actor('ledger', { x: 1150, y: 470, z: 10, scale: 1.6 });
  letter('18 + 1', 1150, 180, { size: 44, rot: -3 }); sparkle(1150, 330, 8); audio.chime();
  await olga('Я думаю, что Тоёка эту курицу отбил… Собака спасла. Ой, я не могу, я сейчас расплачусь, друзья.', { ms: 3600 });
  led.remove();
  await page(P['p-hen']);

  // moment 3: the duck (14 Jan, ~22:00)
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'night'], sky: '#1a2744', cctv: true });
  audio.ambient('night'); await camCenter(1450, 0);
  await say('', '14 января, около 22:00. Камера №2.');
  const duck = actor('duck-white', { x: 1500, z: 8 });
  const shadow = actor('wild-cat', { x: 1600, z: 9, flip: true }); shadow.sprite.style.filter = 'brightness(0)';
  const g = actor(AD + 'sit', { x: 1320, z: 9 });
  duck.add('shake'); letter('КРЯ!', 1500, 380, { size: 30 });
  await gTap({ at: shadow, text: 'На помощь!', radius: 90 });
  g.pose(AD + 'charge'); audio.bark(); await g.move(1570, { dur: 500, anim: 'running' });
  dust(1610, GROUND, 900); shadow.flip(false); await shadow.move(2000, { dur: 600, anim: 'running' });
  duck.rm('shake'); g.pose(AD + 'walk'); await g.move(1440, { dur: 500 }); g.pose(AD + 'sit');
  letter('все на месте?', 1440, 330, { size: 26 });
  await olga('Преступник был нейтрализован специальной службой охраны курятника под руководством Сибабибу…', { ms: 3200 });
  // manty by daylight
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026', 'dacha-snow'] });
  audio.ambient('wind'); await camCenter(1150, 0);
  const hero = actor(AD + 'sit', { x: 1050, z: 9 }); setIdle(hero, adultIdle);
  const manty = actor('manty', { x: 1180, z: 8 });
  await olga('Где герой нашего времени? Где моя героическая сиба?', { ms: 2600 });
  hero.pose(AD + 'eat'); await hero.move(1140, { dur: 400, face: false }); audio.munch(); letter('манты!', 1160, 360, { size: 30 });
  await sleep(900); manty.remove();
  await page(P['p-duck']);
  hero.pose(AD + 'lie'); await hero.move(1250, { dur: 900, anim: 'walking' });
  letter('тёпленько', 1250, 380, { size: 26 });
  await page(P['p-king']);
  audio.stopAll(); chapterDone(7);
}

/* ============ EPILOGUE ============ */
async function epilogue() {
  await seal({ n: 8, title: 'Дорогой дневник', stamp: '2026', years: 'апрель — декабрь 2026', sub: 'Три последние страницы.' });
  scene({ bg: 'dacha', layers: ['dacha-metal', 'dacha-2026'], tintName: 'dawn' });
  audio.ambient('day'); await camCenter(905, 0);
  const d = actor(AD + 'lie', { x: 905, y: 432, z: 9 }); setIdle(d, adultIdle);
  const tuft = actor('fur-tuft', { x: 1000, y: 430, z: 10 });
  await sleep(600);
  const bird = actor('bird-small', { x: cam.x - 40, y: 240, z: 12 });
  await bird.move(1000, { y: 420, dur: 1500, anim: '' }); tuft.remove();
  await bird.move(cam.x + viewW() + 80, { y: 160, dur: 1500, anim: '' }); bird.remove();
  await olga('Забирают вот эту его шерсть и вьют из неё гнёзда себе', { ms: 2400 });
  await page(P['p-fur']);

  setTint(''); addLayer('dacha-autumn', 3);
  d.place(800, GROUND); d.pose(AD + 'sit');
  const push = actor('pushkin', { x: 960, z: 9, flip: true }); push.add('wag');
  await camCenter(880, 900);
  d.add('tilt'); letter('?', 800, 330, { size: 44 });
  await olga('Ты вообще что? Курица, собака, мышь. Ты что вообще такое?', { ms: 2600 });
  d.rm('tilt'); push.remove();
  d.pose(AD + 'sulk'); d.place(240, GROUND); await camCenter(300, 900);
  letter('я арестован', 240, 300, { size: 32 });
  await olga('Он впечатался своей толстой… в эту сетку. И всё, говорит, я арестован.', { ms: 2800 });
  await page(P['p-arrest']);

  window.G.removeLayer('dacha-autumn'); addLayer('dacha-snow', 3); setTint('dawn'); snowfall(true);
  audio.ambient('wind');
  d.pose(AD + 'stand'); d.place(1300, GROUND); await camCenter(1300, 1000);
  await say('', '26 декабря 2026.');
  await toyo('Гости уехали…', { ms: 1600 });
  await gSwipe({ dir: 'any', at: d, text: 'Ну?' });
  audio.tune('run');
  d.flip(true); await follow(d, 500, { speed: 520 });
  letter('Свобода!', 520, 260, { size: 52, stay: true });
  d.pose(AD + 'lie'); audio.tune(null); audio.chime();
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
  { n: 7, title: 'Герой нашего времени', years: 'октябрь 2025 — январь 2026', run: ch7 },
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
  if (window.G.AUTO || window.G.AUTO_DONE_HOOK) { document.title = 'AUTO-DONE'; $('#chapter-label').textContent = 'AUTO-DONE'; return; }
  location.reload();
}
function buildMenu() {
  const s = store.get(), m = $('#menu'); m.innerHTML = '';
  const btn = (t, fn, ghost) => { const b = document.createElement('button'); b.className = 'menu-btn' + (ghost ? ' ghost' : ''); b.textContent = t; b.onclick = () => { audio.ensure(); audio.pop(); fn(); }; m.appendChild(b); };
  const next = (s.chapter == null ? -1 : s.chapter) + 1;
  if (s.chapter == null) btn('Открыть дневник', () => playFrom(0));
  else if (next < CHAPTERS.length) btn(`Дальше: ${CHAPTERS[next].title}`, () => playFrom(next));
  else btn('Листать дневник', () => diary.open(0));
  if (s.chapter != null) {
    btn('Главы', openChapters, true);
    if (next < CHAPTERS.length) btn('Листать дневник', () => diary.open(0), true);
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

// debug: ?ch=4 jumps to a chapter (for testing)
const q = new URLSearchParams(location.search);
buildMenu();
if (q.has('ch')) { const n = +q.get('ch'); setTimeout(() => playFrom(n, q.has('one')), 50); }
})();
