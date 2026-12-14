import { forwardRef, type ButtonHTMLAttributes, type ReactNode, type Ref } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost-light'

type Common = {
  variant?: Variant
  size?: 'md' | 'sm'
  block?: boolean
  /** Icon shown in the round badge. Pass `false` to hide it. Defaults to an arrow. */
  icon?: ReactNode | false
  className?: string
  children: ReactNode
}

type AsLink = Common & { to: string; onClick?: () => void; 'aria-label'?: string }
type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & { to?: undefined }

export type ButtonProps = AsLink | AsButton

function classes({ variant = 'primary', size = 'md', block, icon, className = '' }: Common) {
  return ['btn', `btn--${variant}`, size === 'sm' && 'btn--sm', block && 'btn--block', icon === false && 'btn--no-icon', className]
    .filter(Boolean)
    .join(' ')
}

function Inner({ icon, children }: Pick<Common, 'icon' | 'children'>) {
  return (
    <>
      <span>{children}</span>
      {icon !== false && (
        <span className="btn__icon" aria-hidden="true">
          {icon ?? (
            <>
              <ArrowRight strokeWidth={2} />
              <ArrowRight strokeWidth={2} />
            </>
          )}
        </span>
      )}
    </>
  )
}

/** VERDANT button: a link when given `to`, otherwise a real <button>. */
export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(props, ref) {
  if (props.to !== undefined) {
    const { to, onClick, children, icon, variant, size, block, className, ...rest } = props
    return (
      <Link ref={ref as Ref<HTMLAnchorElement>} to={to} onClick={onClick} className={classes({ variant, size, block, icon, className, children })} {...rest}>
        <Inner icon={icon}>{children}</Inner>
      </Link>
    )
  }
  const { children, icon, variant, size, block, className, type = 'button', ...rest } = props as AsButton
  return (
    <button ref={ref as Ref<HTMLButtonElement>} type={type} className={classes({ variant, size, block, icon, className, children })} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  )
})
