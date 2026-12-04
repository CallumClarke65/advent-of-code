import "dotenv/config"
import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";
import { minimumInstructionsForBarcode } from "./shared";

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

main()
