import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";

async function main() {
    const inputList = (await getInputRaw(2026, 2)).split('')

    const sw = new Stopwatch()
    sw.start()

    const distance = longestPossibleDistance(inputList)

    console.log(`The longest possible distance for the robot\'s program is: ${distance}`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

function distanceFromAToB(a: string, b: string): number {
    const waypointPattern = 'roygbv'

    if (a === b) {
        return waypointPattern.length;
    } else {
        return mod(waypointPattern.indexOf(b) - waypointPattern.indexOf(a), 6)
    }
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}


export function longestPossibleDistance(program: string[]): number {
    // To max the distance we, need to go r->r, o->o, y->y, etc. as much as possible
    // Then to get between the blocks of 'rrrr', 'ooo', 'yyyyyyy', etc., pick a route that gives us a distance of '5'

    let waypointCounts: Record<string, number> = {}
    program.forEach(n => {
        waypointCounts[n] != null ? waypointCounts[n]++ : waypointCounts[n] = 1
    })

    let distanceSoFar = 0;
    let lastWaypoint = 'r'; // We start from r

    ['r','v','b','g','y','o'].forEach(w => {
        if (waypointCounts[w] > 0) {
            distanceSoFar += distanceFromAToB(lastWaypoint, w) // Jump from the last 'block'
            distanceSoFar += 6 * (waypointCounts[w] - 1)
            
            lastWaypoint = w
        }
    })

    return distanceSoFar
}

main()
