import "dotenv/config"
import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";
import { parseForest } from "./shared";

async function main() {
    const rawInput = await getInputRaw(2026, 3)

    const sw = new Stopwatch()
    sw.start()

    const forest = parseForest(rawInput)

    console.log(`There are ${findSquareCount(forest)} squares in the forest, including rotated squares`)

    console.log(`Elapsed time - ${sw.stop()}`)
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

            // Me: Start by looking at every possible tree that can be the 2nd vertex of our square
            // Elf: But won't that be up to O(n^2)?
            // Me: You're here for a long time not a good time

            for (let k = j + 1; k < forest[i].length; k++) {
                for (let m = i; m < forest.length; m++) {

                    if (forest[m][k] === '#') {
                        // Me: Good, now work clockwise to see if the the prospective 3rd and 4th vertices are trees
                        // Elf: There must be a better way
                        // Me: Yeah the better way is that you don't forget where you planted the trees

                        const distanceInJDirection = k - j
                        const distanceInIDirection = m - i

                        // 3rd vertex
                        const thirdVertexX = k - distanceInIDirection
                        const thirdVertexY = m + distanceInJDirection

                        // 4th vertex
                        const fourthVertexX = thirdVertexX - distanceInJDirection
                        const fourthVertexY = thirdVertexY - distanceInIDirection

                        // First check for references beyond the bounds of the forest and skip
                        if (
                           thirdVertexX >= forest.length
                        || thirdVertexX < 0
                        || fourthVertexX >= forest.length
                        || fourthVertexX < 0
                        || thirdVertexY >= forest.length
                        || thirdVertexY < 0
                        || fourthVertexY >= forest.length
                        || fourthVertexY < 0
                        ) {
                            continue;
                        }

                        // Now check that the 3rd and 4th vertices are trees
                        if (
                            forest[thirdVertexY][thirdVertexX] === '#'
                        &&  forest[fourthVertexY][fourthVertexX] === '#') {
                            foundSquares++;
                        }
                    }
                }
            }
        }
    }

    return foundSquares
}

main()