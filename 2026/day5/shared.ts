export class Microwave {
    currentValue: number

    constructor(readonly buttons: Button[]) {
        this.currentValue = 0
    }
}

abstract class Button {
    abstract press(): (input: number) => number;
}

export class AppendButton extends Button {
    constructor(readonly appendValue: number) { super(); }
    press(): (input: number) => number {
        return (input: number) => {
            return parseInt(input.toString().concat(this.appendValue.toString()));
        };
    }
}

export class MultiplyButton extends Button {
    constructor(readonly multiplyValue: number) { super(); }
    press(): (input: number) => number {
        return (input: number) => {
            return input * this.multiplyValue;
        };
    }
}

export class DivideButton extends Button {
    constructor(readonly divideValue: number) { super(); }
    press(): (input: number) => number {
        return (input: number) => {
            return Math.floor(input / this.divideValue);
        };
    }
}

export class ReplaceButton extends Button {
    constructor(readonly replaceA: number, readonly withB: number) { super(); }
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
