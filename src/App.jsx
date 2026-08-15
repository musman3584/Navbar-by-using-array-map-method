import './App.css'
function App() {

  const items = ["Home", "About", "Contact"];

  return (
    <>
      <ul className="nav">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  )
}

export default App
