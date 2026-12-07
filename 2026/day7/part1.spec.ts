import { expect, test } from 'vitest'
import { parseInstructionList, findLocationById, Location } from './part1'

const testInstructionList =
{
    rawInput: 'A is at 10606,13707\nB is +17,-161 from A\nC is -91,+60 from D\nE is at 10379,13888\nG is +0,-0 from H\nSHOVEL is between F and C\nF is at 9960,13817\nD is between E and B',
    shovelLocation: {
        x: 10185,
        y: 13797
    } as Location
}

test("findLocationById should correctly find the shovel location", async () => {
    const instructionsList = parseInstructionList(testInstructionList.rawInput)
    expect(findLocationById(instructionsList,"SHOVEL")).toEqual(testInstructionList.shovelLocation)
})
