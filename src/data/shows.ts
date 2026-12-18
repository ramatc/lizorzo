/**
 * Shows / fechas.
 *
 * CÓMO AGREGAR UNA FECHA
 * 1. Copiá un objeto del array `shows` y pegalo al final.
 * 2. Cambiá el `id` por uno único (sugerencia: AAAA-MM-DD-lugar).
 * 3. `date` va en formato AAAA-MM-DD con la fecha LOCAL del show
 *    (no se convierte a UTC, el día que escribas es el día que se muestra).
 * 4. Elegí el `status`:
 *    - 'available'   → entradas a la venta (si hay `ticketUrl` se muestra el botón ENTRADAS)
 *    - 'sold_out'    → sold out
 *    - 'coming_soon' → entradas próximamente
 *    - 'free'        → entrada libre y gratuita
 *    Si las entradas no se venden online, usá `ticketInfo` (precio / modo de pago)
 *    y `infoUrl` (por ejemplo el posteo del flyer): se muestra un botón MÁS INFO.
 * 5. Los campos opcionales que no completes simplemente no se muestran.
 *
 * No hace falta ordenar ni borrar fechas viejas: la web muestra solo las de
 * hoy en adelante y las ordena sola.
 */

export type ShowStatus = 'available' | 'sold_out' | 'coming_soon' | 'free'

export type Show = {
  id: string
  /** Local date of the show, YYYY-MM-DD. */
  date: string
  city: string
  country: string
  /** ISO 3166-1 alpha-2 (e.g. 'AR'); shows a flag next to the country when it exists in CountryFlag. */
  countryCode?: string
  venue: string
  title?: string
  /** Local time, HH:MM (24h). */
  time?: string
  ticketUrl?: string
  /** Short ticket note shown when there is no purchase link (prices, method). */
  ticketInfo?: string
  /** Where to read more when tickets are not sold online (e.g. the flyer post). */
  infoUrl?: string
  locationUrl?: string
  status: ShowStatus
}

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const shows: Show[] = [
  {
    // Fuente: flyer de Nómada ("SAB 23 ENE"). Año 2027 confirmado.
    id: '2027-01-23-style-one-qro',
    date: '2027-01-23',
    city: 'Querétaro, Qro.',
    country: 'México',
    countryCode: 'MX',
    venue: 'Style One Skateshop',
    title: 'Pacifiko K · Lizorzo invitado especial',
    time: '18:00',
    ticketInfo: 'General $200 · M&G $400 MXN · Boletos en Boletia',
    infoUrl: 'https://www.instagram.com/p/DesjoIDnWyJ/',
    locationUrl: mapsSearch('Andrés Balvanera 30, Centro, Querétaro, Qro., México'),
    status: 'sold_out',
  },
  {
    // Fuente: bio de Instagram + flyer de Nómada ("SAB 30 ENE"). Año 2027 confirmado.
    id: '2027-01-30-depto-mx',
    date: '2027-01-30',
    city: 'Cd. Nezahualcóyotl, Edomex',
    country: 'México',
    countryCode: 'MX',
    venue: 'Depto MX',
    title: 'Pacifiko K · Lizorzo invitado especial',
    time: '20:00',
    ticketInfo: 'General $200 · M&G $400 MXN · Boletos en Boletia',
    infoUrl: 'https://www.instagram.com/p/DeiOCpjHZmv/',
    locationUrl: mapsSearch('Depto MX, Ciudad Nezahualcóyotl, Estado de México'),
    status: 'sold_out',
  },
  {
    // Fuente: flyer de Nómada ("SAB 6 FEB"). Año 2027 confirmado en el posteo.
    id: '2027-02-06-rebel-rebel-cdmx',
    date: '2027-02-06',
    city: 'Ciudad de México',
    country: 'México',
    countryCode: 'MX',
    venue: 'Rebel Rebel',
    title: 'Pacifiko K · Lizorzo invitado especial',
    time: '20:00',
    ticketInfo: 'General $350 · M&G $430 MXN · Boletos en Boletia',
    infoUrl: 'https://www.instagram.com/p/Dg0znZKk35Y/',
    locationUrl: mapsSearch('Oxford 11, Juárez, Cuauhtémoc, CDMX, México'),
    status: 'available',
  },
  {
    // Fuente: flyer de Nómada ("FEB 13 · 8 PM"). Año 2027 confirmado en el posteo.
    id: '2027-02-13-casa-umbral-puebla',
    date: '2027-02-13',
    city: 'Puebla',
    country: 'México',
    countryCode: 'MX',
    venue: 'Casa Umbral',
    title: 'Mugshot · SIE7E Tour · Lizorzo invitado',
    time: '20:00',
    ticketInfo: 'General $200 · M&G $400 MXN · Boletos en Boletia',
    infoUrl: 'https://www.instagram.com/p/DhEdbWfARHv/',
    locationUrl: mapsSearch('Calle 3 Sur 508, Centro, Puebla, México'),
    status: 'available',
  },
]
