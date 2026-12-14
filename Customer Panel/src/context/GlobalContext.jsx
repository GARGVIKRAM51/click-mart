import { createContext, useState, useContext } from 'react';

// 1. Create the context
const GlobalContext = createContext();

// 2. Create a Provider component
export function GlobalProvider({ children }) {
  const [cartItems, setCartItems] = useState({}); // Your global state variable

  return (
    <GlobalContext.Provider value={{ cartItems, setCartItems }}>
      {children}
    </GlobalContext.Provider>
  );
}
// 3. Custom hook for easy access in any page
export function useGlobalContext() {
  return useContext(GlobalContext);
}