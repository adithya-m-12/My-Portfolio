import { createContext, useContext, useLayoutEffect, useMemo, useReducer } from 'react'
import PropTypes from 'prop-types'

// Context helps demonstrate React's Context API and unidirectional data flow
const ThemeContext = createContext()

const initialState = {
  mode: 'light',
  drawerOpen: false,
}

function themeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_MODE':
      return { ...state, mode: state.mode === 'light' ? 'dark' : 'light' }
    case 'SET_DRAWER_OPEN':
      return { ...state, drawerOpen: action.payload }
    default:
      return state
  }
}

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState)

  // useLayoutEffect ensures DOM updates for theme happen before paint
  useLayoutEffect(() => {
    const root = document.documentElement
    if (state.mode === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.mode])

  const actions = useMemo(
    () => ({
      toggleTheme: () => dispatch({ type: 'TOGGLE_MODE' }),
      openDrawer: () => dispatch({ type: 'SET_DRAWER_OPEN', payload: true }),
      closeDrawer: () => dispatch({ type: 'SET_DRAWER_OPEN', payload: false }),
      toggleDrawer: () =>
        dispatch({ type: 'SET_DRAWER_OPEN', payload: !state.drawerOpen }),
    }),
    [state.drawerOpen],
  )

  const value = useMemo(
    () => ({
      mode: state.mode,
      drawerOpen: state.drawerOpen,
      ...actions,
    }),
    [actions, state.drawerOpen, state.mode],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}


