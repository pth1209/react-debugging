import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  const [isEven, setIsEven] = useState(true)

  const increment = () => {
    setCount(count + 1)
    // BUG #3: Logic error - using assignment (=) instead of comparison (===)
    // This will always set isEven to true instead of checking if count is even
    setIsEven(count % 2 == 0) // Should be count % 2 === 0
  }

  const decrement = () => {
    setCount(count - 1)
    setIsEven(count % 2 === 0)
  }

  const reset = () => {
    setCount(0)
    setIsEven(true)
  }

  return (
    <div className="counter">
      <div className="count-display">
        <h3>Count: {count}</h3>
        <p className={`parity ${isEven ? 'even' : 'odd'}`}>
          {isEven ? 'Even' : 'Odd'}
        </p>
      </div>
      
      <div className="counter-buttons">
        <button onClick={decrement} className="counter-btn">-</button>
        <button onClick={reset} className="counter-btn reset">Reset</button>
        <button onClick={increment} className="counter-btn">+</button>
      </div>
    </div>
  )
}

export default Counter
