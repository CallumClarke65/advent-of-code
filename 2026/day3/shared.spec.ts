import { expect, test } from 'vitest'
import { parseForest } from './shared'

const testForests = [
    {
        forest: '#...#\n.....\n.....\n.....\n#...#',
        parsedForest: [
            ['#', '.', '.', '.', '#'],
            ['.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.'],
            ['#', '.', '.', '.', '#'],
        ]
    }
]

test.each(testForests)("parseForest($forest) should parse correctly", async ({ forest, parsedForest }) => {

    expect(parseForest(forest)).toEqual(parsedForest)
})