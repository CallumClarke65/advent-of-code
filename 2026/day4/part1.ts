import "dotenv/config"
import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";

async function main() {
    const rawInput = await getInputRaw(2026, 4)

    const sw = new Stopwatch()
    sw.start()

    const barcodes = parseInputIntoBarcodes(rawInput)

    let sum = 0
    barcodes.forEach(barcode => { sum += minimumInstructionsForBarcode(barcode)})

    console.log(`The list of barcodes requires ${sum} instructions`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

function parseInputIntoBarcodes(input: string): string[] {
    return input.split('\n')
}

export function minimumInstructionsForBarcode(barcode: string): number {

    // Special case where everything is unknown
    if (barcode.split('').every(v => v === '?')) { 
        return 1
    }

    for (let i = 1; i <= barcode.length; i++) {
        if (hasSequenceOfLengthN(barcode, i)) {
            return i
        }
    }

    throw new Error('*Shrugs at elf* I don\'t know what to tell you buddy, we shouldn\'t get here')
}

function hasSequenceOfLengthN(barcode: string, sequenceLength: number): boolean {
    // Imagine we're dividing the barcode into segments of length N
    // Then, from each segment, gather the character in position 0, 1, etc. up to N
    // If these all match (ignoring '?' values), then we can nail in a value for position X in each segment
    // If we can do that for every segment, then we've found a full sequence

    let segmentCharacters: string[][] =
    Array.from({ length: sequenceLength }, () => []);

    for (var i = 0, charsLength = barcode.length; i < charsLength; i++) {
        segmentCharacters[i % sequenceLength].push(barcode.charAt(i))
    }

    for(const segmentCharacterGroup of segmentCharacters) {
        // Ignore the '?' because these are wildcards
        const withoutUnknowns = segmentCharacterGroup.filter(v => v != '?')

        if (withoutUnknowns.some(v => v != withoutUnknowns[0])) { return false; }
    }

    return true;    
}

main()
