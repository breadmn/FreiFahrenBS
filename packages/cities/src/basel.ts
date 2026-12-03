import { CITY_DATABASES } from './databases'
import type { CityConfig } from './types'

export const BASEL: CityConfig = {
    slug: 'basel',
    subdomain: 'basel',
    // Also the OSM boundary name the seed's Overpass area query matches on.
    displayName: 'Basel',
    // Local test city: served from the vite dev server on the basel.localhost subdomain.
    publicAppUrl: 'http://basel.localhost:1871',
    listed: true,
    dbName: CITY_DATABASES.basel.dbName,
    dbBinding: CITY_DATABASES.basel.dbBinding,
    lang: 'de',
    timezone: 'Europe/Zurich',
    reporting: {
        telegramForwardingEnabled: false,
    },
    map: {
        center: [7.5886, 47.5596],
        zoom: 12,
        // Basel plus the cross-border BVB termini (Saint-Louis FR, Weil am Rhein DE) [west, south, east, north].
        bounds: [7.52, 47.52, 7.7, 47.62],
        styleUrl: 'http://localhost:3000/styles/basel.json',
    },
    tiles: {
        osmUrl: 'https://download.geofabrik.de/europe/switzerland-latest.osm.pbf',
        clipToMapBounds: true,
    },
    seed: {
        adminLevel: '^8$',
        operators: ['BVB', 'Basler Verkehrs-Betriebe'],
        routeTypePriority: ['tram', 'bus'],
        // BVB bus refs are two-digit; trams are 1–2 digits and not filtered.
        routeRefPatterns: { bus: String.raw`^\d{2}$` },
        // Line colors come from the OSM colour tags on the route relations.
        colors: {},
        defaultLineColor: '#000000',
    },
    telegram: {
        inspectorKeywords:
            'Kontrolleure, Kontrolle, Kontrolleur, Kontrollen, in Uniform, BVB, Fahrkontrolle, ' +
            'Security, männlich/weiblich gelesen',
        // BLT trams, the S-Bahn and night buses are not seeded; sightings there are still reports.
        untrackedLinesNote:
            'Sightings on OTHER lines (BLT trams, S-Bahn, night buses) are still reports if a station name is mentioned: ' +
            'extract the station.',
        circularLineAlias: '',
        circularLinePattern: '',
        abbreviations: [
            [String.raw`str\.?(?=\s|$|\/|,|\)|-)`, 'strasse'],
            [String.raw`\bhbf\.?\b`, 'hauptbahnhof'],
            [String.raw`\bpl\.?\b`, 'platz'],
        ],
        promptExamples: `Message: "2 kontrolleure in der 3 richtung badischer bahnhof"
{"stationName": "Badischer Bahnhof", "directionName": null}

Message: "sind am barfüsserplatz ausgestiegen, 1 in zivil"
{"stationName": "Barfüsserplatz", "directionName": null}

Message: "zwei männlich gelesen, schwarze jacken"
{"stationName": null, "directionName": null}
`,
    },
    community: {
        telegramChatId: '-1001370021231',
    },
}
