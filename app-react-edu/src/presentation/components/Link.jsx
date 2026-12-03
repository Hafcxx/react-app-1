import { navigateTo } from '../hooks/useNavigation.js'

export function Link({ to, className = '', children, onClick, ...props }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        navigateTo(to)
      }}
      {...props}
    >
      {children}
    </a>
  )
}
