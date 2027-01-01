/* Pizzaura Games - ingrediente del giocatore e sfondo: si scelgono nel profilo, sono tutti liberi */
const INGREDIENTI = [['pomodoro', 'Pomodoro'], ['fungo', 'Fungo'], ['bocconcino', 'Mozzarella'], ['peperonata', 'Peperone giallo'], ['olivona', 'Oliva'], ['ananas', 'Ananas'], ['salame', 'Salame'], ['basilico', 'Basilico'], ['uovo', 'Uovo'], ['impasto', 'Impasto'], ['fetta', 'Fetta'], ['peperoncino', 'Peperone rosso'], ['aglio', 'Aglio'], ['melanzana', 'Melanzana'], ['parmigiano', 'Formaggio'], ['oro', "Fetta d'oro"], ['cosmo', 'Cosmo']];
const TEMI = [['piazza', 'La piazza', '#f6c9a0'], ['orto', "L'orto", '#7f9a52'], ['golfo', 'Golfo di Napoli', '#8fc4e8'], ['notte', 'Luna di pizza', '#241a4e'], ['dolce', 'Pizza dolce', '#e8b0d4'], ['forno', 'Forno a legna', '#2a0f0a'], ['neve', 'Baita', '#2c4a72'], ['neon', 'Città al neon', '#1a2436'], ['mare', 'In fondo al mare', '#157f97'], ['tempio', 'Tempio perduto', '#4a3f3a'], ['spazio', 'Spazio', '#0c0a22'], ['oro', 'Sala del trono', '#1a1208']];
const coloreTema = id => TEMI.find(x => x[0] === id)?.[2] || '#2a0f0a', livNum = () => livello().n + 1;
/* la faccia del padrone del telefono; agli altri giocatori toccano gli altri ingredienti */
const Io = (size, umore = 'ciao', o = {}) => Art.tag((INGREDIENTI.some(x => x[0] === Dati.d.avatar) ? Dati.d.avatar : 'fetta') + '-' + umore, size, o.cls || '', o.style || '');
const faccia = (i, size, umore = 'ciao', cls = '', style = '') => i === 0 ? Io(size, umore, { cls, style }) : Art.tag(volto(i, umore), size, cls, style);
/* salita di livello, mostrata a fine partita */
let salito = ''; function saliDi(p) { const a = livNum(); if (a <= p) return false; salito = `<div class="livup"><h3>${T('Livello {n}!', { n: a })}</h3></div>`; setTimeout(() => Suono('livello'), 900); return true; }
const usaLivello = () => { const h = salito; salito = ''; return h; };
