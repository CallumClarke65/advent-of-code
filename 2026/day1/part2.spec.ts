import { findLeastCommonIds, solution } from './part2'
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

test("findLeastCommonIds for testNumberList should return 45,78,55", async () => {
    const result = findLeastCommonIds(testNumberList, 3)
    expect(result).toEqual(["55", "45", "78"])
})

test("solution for 45,78,55 should return 193050", async () => {
    const result = solution(["45", "78", "55"])
    expect(result).toEqual(193050)
})