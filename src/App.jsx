import { useState } from "react";

function SomaInputs() {
  const [v1, setV1] = useState('');
  const [v2, setV2] = useState('');
  const [soma, setSoma] = useState(0);

  const somar = () => setSoma(Number(v1) + Number(v2));

  return (
    <>
      <input type="number" onChange={e => setV1(e.target.value)} />
      <input type="number" onChange={e => setV2(e.target.value)} />
      <button onClick={somar}>Somar</button>
      <p>Resultado: {soma}</p>
    </>
  );
}

export default SomaInputs;