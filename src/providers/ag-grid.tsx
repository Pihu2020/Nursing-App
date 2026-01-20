import React, { createContext, useContext, useState, ReactNode } from 'react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { GridApi } from 'ag-grid-community'

interface AgGridContextType {
  setGridApi: (api: GridApi, id?: string) => void
  gridApiRef: { [key: string]: GridApi | null }
}

const AgGridContext = createContext<AgGridContextType | null>(null)

export const useAgGrid = () => {
  const context = useContext(AgGridContext)
  if (!context) {
    throw new Error('useAgGrid must be used within an AgGridProvider')
  }
  return context
}

export const AgGridProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gridApis, setGridApis] = useState<{ [key: string]: GridApi | null }>({})

  const setGridApi = (api: GridApi, id = 'one') => {
    setGridApis(prev => ({ ...prev, [id]: api }))
  }

  return (
    <AgGridContext.Provider
      value={{
        setGridApi,
        gridApiRef: gridApis
      }}
    >
      {children}
    </AgGridContext.Provider>
  )
}
