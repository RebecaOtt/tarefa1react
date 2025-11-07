import React, { useState } from 'react';

function App() {

  const [count, setCount] = useState(0);
  function increment(){
    setCount(count + 1)
  }
  return (
    <div className="App">
      <header className="App-header">
        <p>
          Quantidade de vezes clicadas no botão: {count}
        </p>
        <button onClick={increment}>Clique aqui</button>
      </header>
    </div>
  );
}

export default App;