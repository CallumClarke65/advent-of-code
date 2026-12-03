import "dotenv/config"
import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";

async function main() {
    const rawInput = await getInputRaw(2026, 3)

    const sw = new Stopwatch()
    sw.start()

    const forest = parseForest(rawInput)

    console.log(`There are ${findSquareCount(forest)} squares in the forest`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

export function parseForest(rawInput: string): string[][] {
    return rawInput.split('\n').map(r => r.split(''))
}

export function findSquareCount(forest: string[][]): number {
    let foundSquares = 0;
    for (let i = 0; i < forest.length; i++) {
        for (let j = 0; j < forest[i].length; j++) {
            // Be careful not to find duplicate squares
            // Start at the top left and work right then down

            if (forest[i][j] === '.') {
                // A square can't start from here
                continue;
            }

            let treesLocationsInIDirection: number[] = []

            // Find other trees in the x direction
            for (let k = j + 1; k < forest[i].length; k++) {
                if (forest[i][k] === '#') {
                    treesLocationsInIDirection.push(k)
                }
            }

            let treesLocationsInJDirection: number[] = []

            // Find other trees in the y direction
            for (let m = i + 1; m < forest.length; m++) {
                if (forest[m][j] === '#') {
                    treesLocationsInJDirection.push(m)
                }
            }

            for (const x of treesLocationsInIDirection) {
                for (const y of treesLocationsInJDirection) {
                    if (forest[y][x] === '#' && (x-j === y-i)) {
                        console.log(`Found square. Top left: ${i},${j}, Bottom right: ${x},${y}`)
                        foundSquares++;
                    }
                }
            }
        }
    }

    return foundSquares
}

main()