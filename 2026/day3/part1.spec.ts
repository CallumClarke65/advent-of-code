import { expect, test } from 'vitest'
import { findSquareCount } from './part1'
import { parseForest } from './shared'

const testForests = [
    {
        forest: '#...#\n.....\n.....\n.....\n#...#',
        squareCount: 1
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

test.each(testForests)("findSquareCount($forest) should return $squareCount", async ({ forest, squareCount }) => {
    expect(findSquareCount(parseForest(forest))).toEqual(squareCount)
})