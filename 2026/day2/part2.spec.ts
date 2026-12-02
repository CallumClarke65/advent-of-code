import { longestPossibleDistance } from './part2'
import { expect, test } from 'vitest'

const testPrograms = [
    {
        program: ['r','y','b','r','y','b'],
        longestDistance: 32,
    },
    {
        program: [ 'g', 'r', 'o', 'o', 'v', 'y', 'y', 'o', 'y', 'o' ],
        longestDistance: 55,   
    },
    {
        program: [ 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v' ],
        longestDistance: 103,
    }
]

test.each(testPrograms)("longestPossibleDistance for $program should return $longestDistance", async ({program, longestDistance}) => {
    expect(longestPossibleDistance(program)).toEqual(longestDistance)
})

