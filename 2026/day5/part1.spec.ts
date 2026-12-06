import { expect, test } from 'vitest'
import { AppendButton, BackspaceButton, DivideButton, Microwave, MultiplyButton, OctalButton, ReplaceButton } from './shared'
import { Part1Microwave } from './part1'


const testMicrowave = new Part1Microwave(
    new Microwave([
        new AppendButton(9),
        new MultiplyButton(9),
        new DivideButton(2),
        new ReplaceButton(1, 9),
        new OctalButton(),
        new BackspaceButton()
    ]
))


test("Test Microwave should have a sum of possible values of 4268", async () => {
    expect(testMicrowave.findSumOfPossibleValues()).toEqual(4268)
})
