import { getInputRaw } from "../../shared/getInputRaw"
import { Stopwatch } from "../../shared/stopwatch"
import { Microwave, parseInputIntoMicrowave } from "./shared"

async function main() {
    const rawInput = await getInputRaw(2026, 5)

    const sw = new Stopwatch()
    sw.start()

    const microwave = parseInputIntoPart1Microwave(rawInput)

    console.log(`The sum of possible values is ${microwave.findSumOfPossibleValues()}`)
    console.log(`Elapsed time - ${sw.stop()}`)
}

export class Part1Microwave extends Microwave {

    constructor(microwave: Microwave) {
        super(microwave.buttons);
        Object.assign(this, microwave);
    }

    findPossibleValues(): number[] {
        const possibleValues: number[] = [ 0 ]

        // Brute-force our way through every combination of 1,2, and 3 button presses
        for (let i = 0; i < this.buttons.length; i++) {
            for (let j = 0; j < this.buttons.length; j++) {
                for (let k = 0; k < this.buttons.length; k++) {
                    const button1 = this.buttons[i]
                    const button2 = this.buttons[j]
                    const button3 = this.buttons[k]

                    const value1 = button1.press()(this.currentValue)
                    if (value1 && !possibleValues.includes(value1)) {
                        possibleValues.push(value1)
                    }

                    const value2 = button2.press()(value1)
                    if (value2 && !possibleValues.includes(value2)) {
                        possibleValues.push(value2)
                    }

                    const value3 = button3.press()(value2)
                    if (value3 && !possibleValues.includes(value3)) {
                        possibleValues.push(value3)
                    }

                    // Reset the current value for the next iteration
                    this.currentValue = 0
                }
            }
        }

        return possibleValues
    }

    findSumOfPossibleValues(): number {
        const possibleValues = this.findPossibleValues()
        return possibleValues.reduce((acc, val) => acc + val, 0)
    }
}

function parseInputIntoPart1Microwave(input: string): Part1Microwave {
    const microwave = parseInputIntoMicrowave(input);
    return new Part1Microwave(microwave);
}

main()
