"use client"

import React, { createContext, useContext, useState } from "react"

interface FilterState {
  frontLength: string
  bumpFriendly: boolean
  feedingFriendly: boolean
}

interface FilterContextType {
  filters: FilterState
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>
}

const FilterContext = createContext<FilterContextType | null>(null)

interface FilterProviderProps {
  children: React.ReactNode
}

export const FilterProvider = ({ children }: FilterProviderProps) => {
  const [filters, setFilters] = useState<FilterState>({
    frontLength: "",
    bumpFriendly: false,
    feedingFriendly: false,
  })

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      {children}
    </FilterContext.Provider>
  )
}

export const useFilter = () => {
  const context = useContext(FilterContext)

  return context
}
