import { findMostCommonIds, solution } from './part1'
import { expect, test } from 'vitest'

const testNumberList = [
    57,
    57,
    55,
    57,
    76,
    78,
    57,
    45,
    43,
    78,
    43,
    76,
    43,
    78,
    57,
    45,
    57,
    76,
    43,
    43,
    76,
]

test("findMostCommonIds for testNumberList should return 76,57,43", async () => {
    const result = findMostCommonIds(testNumberList, 3)
    expect(result).toEqual(["57", "43", "76"])
})

test("solution for 76,57,43 should return 186276", async () => {
    const result = solution(["76", "57", "43"])
    expect(result).toEqual(186276)
})