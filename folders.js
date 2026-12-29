/* Папки: каждая работа лежит в одной папке */
const FOLDERS=[
{id:'plat',s:'Кабинеты, курсы, калькуляторы',t:'Многостраничные сайты и платформы',i:['speech','red','s-red']},
{id:'site',s:'Психология, медицина, логопедия',t:'Лендинги',i:['s-kpt','s-online','s-year','s-rech']},
{id:'reels',s:'Аватары, субтитры, перевод',t:'Рилсы',i:['chat','map','alalia','mama','zprr','multi']},
{id:'car',s:'Медицина, логопедия',t:'Карусели',i:['c-blue','c-orange','c-speech']},
{id:'brand',s:'Логотип, палитра, голос',t:'Фирменный стиль',i:['brandbook']},
{id:'gr',s:'Устройство техники, анимация',t:'Графика',i:['g-amz']},
{id:'film',s:'Анимация, аватар, YouTube',t:'Длинные видео',i:['repair','sailor','meat','fire','samurai']}];
const folderOf=id=>FOLDERS.find(f=>f.i.includes(id));
