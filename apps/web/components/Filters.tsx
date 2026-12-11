import type { SearchQuery } from '@inmobiliaria/domain';
import { operations, statuses } from '../lib/catalog';

export function Filters({ query = {}, full = false }: { query?: Partial<SearchQuery>; full?: boolean }) {
  return <form role="search" aria-label="Buscar propiedades" action="/propiedades" method="get">
    <div className="fields">
      <label>Operación<select name="operation" defaultValue={query.operation ?? ''}>
        <option value="">Todas</option>
        {Object.entries(operations).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select></label>
      <label>Ciudad<input name="city" defaultValue={query.city} placeholder="Ej. Loma de Tiza" /></label>
      {full && <>
        <label>Tipo de propiedad<input name="propertyType" defaultValue={query.propertyType} placeholder="Ej. casa" /></label>
        <label>Estado<select name="status" defaultValue={query.status ?? ''}>
          <option value="">Todos</option>
          {Object.entries(statuses).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select></label>
      </>}
    </div>
    {full && <fieldset><legend>Precio y orden</legend>
      <p id="precio-ayuda">Para filtrar u ordenar por precio, elige una moneda. Ingresa los límites en centavos (100 = 1 unidad).</p>
      <div className="fields">
        <label>Moneda<select name="currency" defaultValue={query.currency ?? ''}>
          <option value="">Todas</option><option>BOB</option><option>USD</option>
        </select></label>
        <label>Mínimo en centavos<input name="minPriceMinor" type="number" min="0" step="1" defaultValue={query.minPriceMinor} aria-describedby="precio-ayuda" /></label>
        <label>Máximo en centavos<input name="maxPriceMinor" type="number" min="0" step="1" defaultValue={query.maxPriceMinor} aria-describedby="precio-ayuda" /></label>
        <label>Orden<select name="sort" defaultValue={query.sort}>
          <option value="id">Catálogo</option><option value="price-asc">Menor precio</option><option value="price-desc">Mayor precio</option>
        </select></label>
      </div>
    </fieldset>}
    {full && <label className="page-size">Resultados por página<input type="number" name="pageSize" min="1" max="100" step="1" defaultValue={query.pageSize} /></label>}
    <button type="submit">Buscar propiedades</button>
  </form>;
}
