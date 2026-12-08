export const $ = (id) => document.getElementById(id);
export const categories = {burgers:'Hambúrgueres',combos:'Combos',sides:'Acompanhamentos',drinks:'Bebidas',desserts:'Sobremesas'};
export const money = (value) => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(value);
export const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
