import { expect, test } from 'vitest'
import { parseForest, findSquareCount } from './part1'

const testForests = [
    {
        forest: '#...#\n.....\n.....\n.....\n#...#',
        squareCount: 1,
        parsedForest: [
            ['#', '.', '.', '.', '#'],
            ['.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.'],
            ['.', '.', '.', '.', '.'],
            ['#', '.', '.', '.', '#'],
        ]
    },
    {
        forest: '.#..#\n.....\n.....\n.#..#\n.....',
        squareCount: 1
    },
    {
        forest: '#.#.#\n.....\n#.#.#\n.....\n#.#.#',
        squareCount: 5
    },
    {
        forest: '#####\n#####\n#####\n#####\n#####',
        squareCount: 30
    }
]

/*
test.each(testForests)("parseForest($forest) should parse correctly", async ({ forest, parsedForest }) => {

    expect(parseForest(forest)).toEqual(parsedForest)
})
    */

test.each(testForests)("findSquareCount($forest) should return $squareCount", async ({ forest, squareCount }) => {
    expect(findSquareCount(parseForest(forest))).toEqual(squareCount)
})