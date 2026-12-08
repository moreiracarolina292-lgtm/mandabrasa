import { menu } from '../data/menu.js';
export default function handler(req,res){
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  if(req.method !== 'GET'){ res.setHeader('Allow','GET'); res.statusCode=405; return res.end(JSON.stringify({error:'Método não permitido'})); }
  res.statusCode=200; res.end(JSON.stringify(menu));
}
