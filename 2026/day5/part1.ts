import { getInputRaw } from "../../shared/getInputRaw"
import { Stopwatch } from "../../shared/stopwatch"

async function main() {
    const rawInput = await getInputRaw(2026, 5)

    const sw = new Stopwatch()
    sw.start()

    const microwave = parseInputIntoMicrowave(rawInput)

    console.log(`The sum of possible values is ${microwave.findSumOfPossibleValues()}`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

abstract class Button {
    abstract press(): (input: number) => number;
}

export class AppendButton extends Button {
    constructor( readonly appendValue: number ) { super(); }
    press(): (input: number) => number {
        return (input: number) => {
            return parseInt(input.toString().concat(this.appendValue.toString()));
        };
    }
}

export class MultiplyButton extends Button {
    constructor( readonly multiplyValue: number ) { super(); }
    press(): (input: number) => number {
        return (input: number) => {
            return input * this.multiplyValue;
        };
    }
}

export class DivideButton extends Button {
    constructor( readonly divideValue: number ) { super(); }
    press(): (input: number) => number {
        return (input: number) => {
            return Math.floor(input / this.divideValue);
        };
    }
}

export class ReplaceButton extends Button {
    constructor( readonly replaceA: number, readonly withB: number ) { super(); } 
    press(): (input: number) => number {
        return (input: number) => {
            const inputString = input.toString();
            const replacedString = inputString.replaceAll(this.replaceA.toString(), this.withB.toString());
            return parseInt(replacedString);
        };
    }
}

export class OctalButton extends Button {
    press(): (input: number) => number {
        return (input: number) => {
            const inputString = input.toString();
            const octalString = parseInt(inputString, 10).toString(8);
            return parseInt(octalString);
        };
    }
}

export class BackspaceButton extends Button {
    press(): (input: number) => number {
        return (input: number) => {
            if (input === 0) {
                return 0;
            }
            const inputString = input.toString();
            return parseInt(inputString.slice(0, -1));
        };
    }
}

export class Microwave {
    currentValue: number

    constructor( readonly buttons: Button[] ) {
        this.currentValue = 0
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

export function parseInputIntoMicrowave(input: string): Microwave {
    const lines = input.split(' ')
    const buttons: Button[] = []

    // [x] AppendButton
    // [*x] MultiplyButton
    // [/x] DivideButton
    // [x->y] ReplaceButton
    // [oct] OctalButton
    // [bksp] BackspaceButton

    // Use regex to parse the input into buttons
    const appendButtonRegex = /\[(\d+)\]/
    const multiplyButtonRegex = /\[\*(\d+)\]/
    const divideButtonRegex = /\[\/(\d+)\]/
    const replaceButtonRegex = /\[(\d+)->(\d+)\]/
    const octalButtonRegex = /\[oct\]/
    const backspaceButtonRegex = /\[bksp\]/

    for (const line of lines) { 
        const appendButtonMatch = line.match(appendButtonRegex)
        if (appendButtonMatch) {
            buttons.push(new AppendButton(parseInt(appendButtonMatch[1])))
            continue
        }
        const multiplyButtonMatch = line.match(multiplyButtonRegex)
        if (multiplyButtonMatch) {
            buttons.push(new MultiplyButton(parseInt(multiplyButtonMatch[1])))
            continue
        }
        const divideButtonMatch = line.match(divideButtonRegex)
        if (divideButtonMatch) {
            buttons.push(new DivideButton(parseInt(divideButtonMatch[1])))
            continue
        }
        const replaceButtonMatch = line.match(replaceButtonRegex)   
        if (replaceButtonMatch) {
            buttons.push(new ReplaceButton(parseInt(replaceButtonMatch[1]), parseInt(replaceButtonMatch[2])))
            continue
        }
        const octalButtonMatch = line.match(octalButtonRegex)
        if (octalButtonMatch) {
            buttons.push(new OctalButton())
            continue
        }
        const backspaceButtonMatch = line.match(backspaceButtonRegex)
        if (backspaceButtonMatch) {
            buttons.push(new BackspaceButton())
            continue
        }
    }

    return new Microwave(buttons)
}

main()
