import { expect, test } from 'vitest'
import { AppendButton, BackspaceButton, DivideButton, Microwave, MultiplyButton, OctalButton, parseInputIntoMicrowave, ReplaceButton } from './part1'

const appendButtonTestScenarios = [
    {
        button: new AppendButton(3),
        input: 0,
        expectedOutput: 3
    },
    {
        button: new AppendButton(3),
        input: 3,
        expectedOutput: 33
    }
]

const multiplyButtonTestScenarios = [
    {
        button: new MultiplyButton(11),
        input: 0,
        expectedOutput: 0
    },
    {
        button: new MultiplyButton(11),
        input: 123,
        expectedOutput: 1353
    }
]

const divideButtonTestScenarios = [
    {
        button: new DivideButton(7),
        input: 118,
        expectedOutput: 16
    },
    {
        button: new DivideButton(7),
        input: 16,
        expectedOutput: 2,
    }
]

const replaceButtonTestScenarios = [
    {
        button: new ReplaceButton(1, 8),
        input: 101,
        expectedOutput: 808
    },
    {
        button: new ReplaceButton(0, 8),
        input: 0,
        expectedOutput: 8
    }
]

const octalButtonTestScenarios = [
    {
        button: new OctalButton(),
        input: 123,
        expectedOutput: 173
    },
    {
        button: new OctalButton(),
        input: 173,
        expectedOutput: 255
    }
]

const backspaceButtonTestScenarios = [
    {
        button: new BackspaceButton(),
        input: 0,
        expectedOutput: 0
    },
    {
        button: new BackspaceButton(),
        input: 26,
        expectedOutput: 2
    }
]

const testMicrowave = new Microwave([
    new AppendButton(9),
    new MultiplyButton(9),
    new DivideButton(2),
    new ReplaceButton(1, 9),
    new OctalButton(),
    new BackspaceButton()
])

const testMicrowaveInput = '[9] [*9] [/2] [1->9] [oct] [bksp]'

test.each(appendButtonTestScenarios)("AppendButton should append the correct value", async ({ button, input, expectedOutput }) => {
    expect(button.press()(input)).toEqual(expectedOutput)
})

test.each(multiplyButtonTestScenarios)("MultiplyButton should multiply the correct value", async ({ button, input, expectedOutput }) => {
    expect(button.press()(input)).toEqual(expectedOutput)
})

test.each(divideButtonTestScenarios)("DivideButton should divide the correct value", async ({ button, input, expectedOutput }) => {
    expect(button.press()(input)).toEqual(expectedOutput)
})

test.each(replaceButtonTestScenarios)("ReplaceButton should replace the correct value", async ({ button, input, expectedOutput }) => {
    expect(button.press()(input)).toEqual(expectedOutput)
})

test.each(octalButtonTestScenarios)("OctalButton should convert the correct value", async ({ button, input, expectedOutput }) => {
    expect(button.press()(input)).toEqual(expectedOutput)
})

test.each(backspaceButtonTestScenarios)("BackspaceButton should remove the last digit", async ({ button, input, expectedOutput }) => {
    expect(button.press()(input)).toEqual(expectedOutput)
})

test("Test Microwave should have a sum of possible values of 4268", async () => {
    expect(testMicrowave.findSumOfPossibleValues()).toEqual(4268)
})

test("Test Microwave Input should parse correctly", async () => {
    const microwave = parseInputIntoMicrowave(testMicrowaveInput)
    expect(microwave.buttons.length).toEqual(testMicrowave.buttons.length)
    expect(microwave.buttons[0]).toEqual(new AppendButton(9))
    expect(microwave.buttons[1]).toEqual(new MultiplyButton(9))
    expect(microwave.buttons[2]).toEqual(new DivideButton(2))
    expect(microwave.buttons[3]).toEqual(new ReplaceButton(1, 9))
    expect(microwave.buttons[4]).toEqual(new OctalButton())
    expect(microwave.buttons[5]).toEqual(new BackspaceButton())
})