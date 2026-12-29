/* Папки: каждая работа лежит в одной папке */
const FOLDERS=[
{id:'plat',s:'LMS, калькуляторы',t:'Многостраничные сайты и платформы',i:['speech','red','s-red']},
{id:'site',s:'Упаковка и продажи',t:'Лендинги',i:['s-kpt','s-online','s-year','s-rech']},
{id:'reels',s:'AI‑аватары, перевод',t:'Рилсы',i:['chat','map','alalia','mama','zprr','multi']},
{id:'car',s:'Медицина, логопедия',t:'Карусели',i:['c-blue','c-orange','c-speech']},
{id:'brand',s:'Логотип, палитра',t:'Фирменный стиль',i:['brandbook','redbrand']},
{id:'gr',s:'Анимация, карточки',t:'Графика',i:['g-amz','vertebral']},
{id:'film',s:'AI‑видео для YouTube',t:'Длинные видео',i:['repair','sailor','meat','fire','samurai']}];
const folderOf=id=>FOLDERS.find(f=>f.i.includes(id));
const go=x=>x.id==='brandbook'?'#brandbook':x.id==='redbrand'?'#red-brandbook':'#w-'+x.id;
