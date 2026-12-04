import "dotenv/config"
import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";
import { minimumInstructionsForBarcode } from "./shared";

async function main() {
    const rawInput = await getInputRaw(2026, 4)

    const sw = new Stopwatch()
    sw.start()

    const barcode = parseInputIntoBarcode(rawInput)

    console.log(`The list of barcodes requires ${minimumInstructionsForBarcode(barcode)} instructions`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

function parseInputIntoBarcode(input: string): string {
    return input.replaceAll('\n','')
}

main()
