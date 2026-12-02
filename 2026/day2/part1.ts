import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";

async function main() {
    const inputList = (await getInputRaw(2026, 2)).split('')

    const sw = new Stopwatch()
    sw.start()

    const distance = distanceOnProgram(inputList)

    console.log(`The distance for the robot\'s program is: ${distance}`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

export function distanceFromAToB(a: string, b: string): number {
    const waypointPattern = 'roygbv'

    if (a === b) {
        return waypointPattern.length;
    } else {
        return mod(waypointPattern.indexOf(b) - waypointPattern.indexOf(a), 6)
    }
}

export function distanceOnProgram(program: string[]): number {
    let distanceSoFar = distanceFromAToB('r', program[0])

    for(let i=0 ; i < program.length - 1; i++) {
        distanceSoFar = distanceSoFar + distanceFromAToB(program[i], program[i+1])
    }

    return distanceSoFar
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}


main()
