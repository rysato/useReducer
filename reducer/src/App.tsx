import { useReducer } from 'react';

function ventiladorReducer(estadoAtual: string, _ação: unknown) {
  if (estadoAtual === 'Desligado 📴: Sem vento') {
    return 'Ligado: Vento fraco 🍃';
  }
  if (estadoAtual === 'Ligado: Vento fraco 🍃') {
    return 'Ligado: Vento forte 🌪️';
  }
  if (estadoAtual === 'Ligado: Vento forte 🌪️') {
    return 'Desligado 📴: Sem vento';
  }
  return estadoAtual;
}
function Ventilador() {
  const [estado, potencia] = useReducer(ventiladorReducer, 'Desligado 📴: Sem vento');
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>{estado}</h1>
      <div>
        <button onClick={potencia}>
          Potencia do ventilador
        </button>
      </div>
    </div>
  );
}
export default Ventilador