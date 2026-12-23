import { createContext, useContext } from 'react'

export const PriceRequestContext = createContext(() => {})
/** Returns open({ product, division }) for the price request dialog. */
export const usePriceRequest = () => useContext(PriceRequestContext)
