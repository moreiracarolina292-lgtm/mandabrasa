export async function fetchMenu(){
  const response=await fetch('/api/cardapio');
  if(!response.ok) throw new Error('Falha HTTP '+response.status);
  const data=await response.json();
  if(!Array.isArray(data)) throw new Error('Resposta inválida');
  return data;
}
