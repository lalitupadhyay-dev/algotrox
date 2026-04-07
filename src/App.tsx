import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router';
import Body from './Body';
import Problems from './pages/Problems';

function App() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="problems" element={<Problems />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </section>
  )
}

export default App
