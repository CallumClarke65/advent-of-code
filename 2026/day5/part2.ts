import { getInputRaw } from "../../shared/getInputRaw"
import { Stopwatch } from "../../shared/stopwatch"
import { Microwave, parseInputIntoMicrowave } from "./shared"

async function main() {
    const rawInput = await getInputRaw(2026, 5)

    const sw = new Stopwatch()
    sw.start()

    const microwave = parseInputIntoPart2Microwave(rawInput)

    console.log(`The sum of possible values is ${microwave.findSumOfPossibleValues()}`)
    console.log(`Elapsed time - ${sw.stop()}`)
}

export class Part2Microwave extends Microwave {

    constructor(microwave: Microwave) {
        super(microwave.buttons);
        Object.assign(this, microwave);
    }

    findPossibleValues(): number[] {
        // Do a BFS through all possible button press combinations
        // If the result of a button press is greater than 9999, don't add it to the queue
        const possibleValues: number[] = [0]
        const queue: number[] = [0]

        while (queue.length > 0) {
            const currentValue = queue.shift() as number

            for (const button of this.buttons) {
                const newValue = button.press()(currentValue)

                if (newValue <= 9999 && !possibleValues.includes(newValue)) {
                    possibleValues.push(newValue)
                    queue.push(newValue)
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

function parseInputIntoPart2Microwave(input: string): Part2Microwave {
    const microwave = parseInputIntoMicrowave(input);
    return new Part2Microwave(microwave);
}

main()
