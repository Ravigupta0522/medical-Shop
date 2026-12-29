import { createContext, useContext } from 'react';
import { storeConfig } from '../data/storeConfig';

const StoreContext = createContext(storeConfig);

export function StoreProvider({ children }) {
  return <StoreContext.Provider value={storeConfig}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
