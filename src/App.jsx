import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  let handleIncrement =() => {
    setCount(count + 1)
    console.log("count value:",count)
  }
  const [description ,setdescription] =useState("")
  let handleOnChange = (e)=>{
    console.log (e.target.value)
  }

  return (
    <>
      <div>
        <h1>HOme page</h1>
        <p className='description'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere sunt esse incidunt earum dolorem, commodi, omnis quaerat magni ad in pariatur voluptatum. Quas sint, nostrum sequi beatae eius quos hic saepe aspernatur obcaecati a sit natus labore. Autem, alias id.
        </p>
        {/* <b>Name: {name}</b>
      <i>age: ${age}</i> */}
        <b>Count:${count}</b>
        
        <button onClick={(handleIncrement) =>
        
        
        {
          setCount(count + 1)
          console.log(123);
        }


        }>
          Increment

        </button>

      </div>


    </>
  )
}

export default App
