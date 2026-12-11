import type { ReactNode } from 'react';

export function PageShell({ children }: { children: ReactNode }) {
  return <main id="contenido" tabIndex={-1}>{children}</main>;
}

/** Only relative URL references are allowed, including local queries and fragments. */
function isLocalDestination(value: unknown): value is string {
  return typeof value === 'string'
    && value.length > 0
    && value === value.trim()
    && !value.startsWith('//')
    && !/^[a-z][a-z\d+.-]*:/i.test(value)
    && !/[\\\p{Cc}]/u.test(value);
}

export interface NavigationProps {
  label: string;
  links: readonly { href: string; label: string }[];
  currentHref?: string;
}

export function Navigation({ label, links, currentHref }: NavigationProps) {
  return (
    <nav aria-label={label}>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href ?? label}>
            {isLocalDestination(href)
              ? <a href={href} aria-current={href === currentHref ? 'page' : undefined}>{label}</a>
              : label}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export interface SearchFormProps {
  action: string;
  name: string;
  label: string;
  submitLabel: string;
  defaultQuery?: string;
}

export function SearchForm({ action, name, label, submitLabel, defaultQuery }: SearchFormProps) {
  if (!isLocalDestination(action)) return <p>{label}</p>;

  return (
    <form role="search" aria-label={label} method="get" action={action}>
      <label>
        {label}
        <input type="search" name={name} defaultValue={defaultQuery} />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  );
}

export interface PropertyCardProps {
  title: string;
  href?: string;
  heading?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  description?: string;
  details?: readonly { label: string; value: string }[];
}

export function PropertyCard({ title, href, heading: Heading = 'h2', description, details }: PropertyCardProps) {
  return (
    <article>
      <Heading>{isLocalDestination(href) ? <a href={href}>{title}</a> : title}</Heading>
      {description && <p>{description}</p>}
      {details && details.length > 0 && (
        <dl>
          {details.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

export interface StatusMessageProps {
  state: 'empty' | 'loading' | 'error';
  message: string;
}

export function StatusMessage({ state, message }: StatusMessageProps) {
  return <p role={state === 'error' ? 'alert' : 'status'}>{message}</p>;
}
