import { distanceFromAToB, distanceOnProgram } from './part1'
import { expect, test } from 'vitest'

const testPrograms = [
    {
        program: ['r','o','y','g','b','v'],
        distance: 11,
    },
    {
        program: [ 'v', 'b', 'g', 'y', 'o', 'r' ],
        distance: 30,   
    },
    {
        program: [ 'v', 'v', 'v', 'v', 'v', 'v' ],
        distance: 35,
    }
]

const individualDistancePairs = [
    { a: 'r', b: 'r', distance: 6 },
    { a: 'r', b: 'o', distance: 1 },
    { a: 'r', b: 'y', distance: 2 },
    { a: 'r', b: 'g', distance: 3 },
    { a: 'r', b: 'b', distance: 4 },
    { a: 'r', b: 'v', distance: 5 },

    { a: 'o', b: 'r', distance: 5 },
    { a: 'o', b: 'o', distance: 6 },
    { a: 'o', b: 'y', distance: 1 },
    { a: 'o', b: 'g', distance: 2 },
    { a: 'o', b: 'b', distance: 3 },
    { a: 'o', b: 'v', distance: 4 },

    { a: 'y', b: 'r', distance: 4 },
    { a: 'y', b: 'o', distance: 5 },
    { a: 'y', b: 'y', distance: 6 },
    { a: 'y', b: 'g', distance: 1 },
    { a: 'y', b: 'b', distance: 2 },
    { a: 'y', b: 'v', distance: 3 },

    { a: 'g', b: 'r', distance: 3 },
    { a: 'g', b: 'o', distance: 4 },
    { a: 'g', b: 'y', distance: 5 },
    { a: 'g', b: 'g', distance: 6 },
    { a: 'g', b: 'b', distance: 1 },
    { a: 'g', b: 'v', distance: 2 },
    
    { a: 'b', b: 'r', distance: 2 },
    { a: 'b', b: 'o', distance: 3 },
    { a: 'b', b: 'y', distance: 4 },
    { a: 'b', b: 'g', distance: 5 },
    { a: 'b', b: 'b', distance: 6 },
    { a: 'b', b: 'v', distance: 1 },

    { a: 'v', b: 'r', distance: 1 },
    { a: 'v', b: 'o', distance: 2 },
    { a: 'v', b: 'y', distance: 3 },
    { a: 'v', b: 'g', distance: 4 },
    { a: 'v', b: 'b', distance: 5 },
    { a: 'v', b: 'v', distance: 6 },
]

test.each(testPrograms)("distanceOnProgram for $program should return $distance", async ({program, distance}) => {
    expect(distanceOnProgram(program)).toEqual(distance)
})


test.each(individualDistancePairs)("distanceFromAToB($a, $b) should return $distance", async ({ a, b, distance }) => {
    expect(distanceFromAToB(a, b)).toEqual(distance)
})
