import { describe, expect, it } from 'vitest'

import { buildLineVariants } from '../src/db/seed/lines/build-variants'
import type { OsmRelation } from '../src/db/seed/stations/overpass'

// The suite runs with the default seed city (Basel), whose profile scopes bus to
// two-digit refs (`^\d{2}$`) via routeRefPatterns and leaves tram unscoped. Basel
// seeds only tram and bus, so other route types are dropped entirely.
const nodeIdToStationId = new Map([
    [1, 'station-a'],
    [2, 'station-b'],
])

const routeRelation = (id: number, route: string, ref: string): OsmRelation => ({
    type: 'relation',
    id,
    tags: { type: 'route', route, ref },
    members: [
        { type: 'node', ref: 1, role: 'stop' },
        { type: 'node', ref: 2, role: 'stop' },
    ],
})

const refsOf = (relations: OsmRelation[]): string[] =>
    buildLineVariants(relations, nodeIdToStationId).map((variant) => variant.ref)

describe('buildLineVariants — route ref patterns', () => {
    it.each(['30', '41'])('keeps a bus ref matching the configured pattern', (ref) => {
        expect(refsOf([routeRelation(1, 'bus', ref)])).toEqual([ref])
    })

    it.each(['184', 'N8', 'M41'])('drops the out-of-scope bus ref %s', (ref) => {
        expect(refsOf([routeRelation(1, 'bus', ref)])).toEqual([])
    })

    // A ref shared across route types must be judged per type: Basel's tram refs are
    // unscoped, so a tram survives while a non-matching bus ref is dropped.
    it('applies the pattern only to the route type it is configured for', () => {
        expect(refsOf([routeRelation(1, 'tram', '12'), routeRelation(2, 'bus', '184')])).toEqual(['12'])
    })

    it('keeps a tram whose ref happens to match the bus pattern', () => {
        expect(refsOf([routeRelation(1, 'tram', 'M10')])).toEqual(['M10'])
    })
})

describe('buildLineVariants — ref spelling', () => {
    // Some networks tag "S 1" with a space; the app and the Telegram line matcher expect "S1".
    it('drops the space between letters and number', () => {
        expect(refsOf([routeRelation(1, 'tram', 'S 1')])).toEqual(['S1'])
    })

    it('leaves other refs alone', () => {
        expect(refsOf([routeRelation(1, 'tram', '12'), routeRelation(2, 'tram', 'S41')])).toEqual(['12', 'S41'])
    })
})
