import { getInputRaw } from "../../shared/getInputRaw";
import { Stopwatch } from "../../shared/stopwatch";

async function main() {
    const inputList = (await getInputRaw(2026,1)).split('\n').map(v => +v)

    const sw = new Stopwatch()
    sw.start()

    const commonNumbers = findLeastCommonIds(inputList, 3)

    console.log(`The least common numbers in the list are: ${commonNumbers.join(', ')}`)
    console.log(`The solution is ${solution(commonNumbers)}`)

    console.log(`Elapsed time - ${sw.stop()}`)
}

export function findLeastCommonIds(numberList: number[], numberToReturn: number): string[] {
    const numberCounts: Record<string, number> = {}

    numberList.forEach(n => {
        numberCounts[n] != null ? numberCounts[n]++ : numberCounts[n] = 1
    })

    const sorted = Object.keys(numberCounts)
        .sort((valueA, valueB) =>  numberCounts[valueA] > numberCounts[valueB] ? 1 : -1)

    return sorted.slice(0, numberToReturn)
}

export function solution(commonNumbersList: string[]) {
    const nList = commonNumbersList.map(s => +s)
    return nList[0] * nList[1] * nList[2]
}

main()
