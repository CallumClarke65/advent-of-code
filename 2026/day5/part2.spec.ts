import { expect, test } from 'vitest'
import { AppendButton, BackspaceButton, DivideButton, Microwave, MultiplyButton, OctalButton, ReplaceButton } from './shared'
import { Part2Microwave } from './part2'


const testMicrowave = new Part2Microwave(
    new Microwave([
        new AppendButton(9),
        new MultiplyButton(9),
        new DivideButton(2),
        new ReplaceButton(1, 9),
        new OctalButton(),
        new BackspaceButton()
    ]))


test("Test Microwave should have a sum of possible values of 35332647", async () => {
    expect(testMicrowave.findSumOfPossibleValues()).toEqual(35332647)
})
