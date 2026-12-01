import "dotenv/config"
import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";
import { Playground } from "./shared";

console.debug = () => {};

async function main() {
    const sw = new Stopwatch()
    sw.start()
    const rawInput = await getInputRaw(2025,8)
    const playground = new Playground(rawInput)

    playground.connectMultiplePairs(1000)

    console.log(`The product of the sizes of the three largest circuits is ${playground.findProductOfThreeLargestCircuits()}`)
    console.log(`Elapsed time - ${sw.stop()}`)
    // Elapsed time - 00:04.892
}

main()