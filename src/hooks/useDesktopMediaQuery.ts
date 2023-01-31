import { useMediaQuery } from 'react-responsive'
import { screens } from 'tailwindcss/defaultTheme'

const useDesktopMediaQuery = () => {
  return useMediaQuery({ query: `(min-width: ${(screens as any).lg}` })
}

export const useTouchDeviceMediaQuery = () => {
  return useMediaQuery({ query: `(hover: none) and (pointer: coarse)` })
}

export default useDesktopMediaQuery
