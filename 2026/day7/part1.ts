import { getInputRaw } from "../../shared/getInputRaw"
import { Stopwatch } from "../../shared/stopwatch"

async function main() {
    const rawInput = await getInputRaw(2026, 7)

    const sw = new Stopwatch()
    sw.start()

    const instructions = parseInstructionList(rawInput)
    const shovelLocation = findLocationById(instructions, 'SHOVEL')

    console.log(`The location of the shovel is ${shovelLocation.x},${shovelLocation.y}`)
    console.log(`Elapsed time - ${sw.stop()}`)
}

// "the Elf warns you to be careful; there are a lot of extra unrelated instructions in there for non-shovel things"
// I slap the elf, tell him he should have brought the shovel, and that I'll take my time

export function parseInstructionList(rawList: string): Instruction[] {
    const absoluteLocationRegex = /(.*) is at (\d+),(\d+)/
    const relativeLocationRegex = /(.*) is (.*),(.*) from (.*)/
    const betweenLocationRegex = /(.*) is between (.*) and (.*)/

    const lines = rawList.split('\n')
    let instructions: Instruction[] = []

    for (const line of lines) {
        const absoluteLocationMatch = line.match(absoluteLocationRegex)
        const relativeLocationMatch = line.match(relativeLocationRegex)
        const betweenLocationMatch = line.match(betweenLocationRegex)

        if (absoluteLocationMatch) {
            instructions.push(new AbsoluteLocationInstruction(absoluteLocationMatch[1], parseInt(absoluteLocationMatch[2]), parseInt(absoluteLocationMatch[3])))
            console.log('AbsoluteLocationInstruction',absoluteLocationMatch[1])
            continue;
        }

        if (relativeLocationMatch) {
            instructions.push(new RelativeLocationInstruction(relativeLocationMatch[1], relativeLocationMatch[4], parseInt(relativeLocationMatch[2]), parseInt(relativeLocationMatch[3])))
            console.log('RelativeLocationInstruction',relativeLocationMatch[1])
            continue;
        }

        if (betweenLocationMatch) {
            instructions.push(new BetweenInstruction(betweenLocationMatch[1], betweenLocationMatch[2], betweenLocationMatch[3]))
            console.log('BetweenInstruction',betweenLocationMatch[1])
            continue;
        }
    }

    console.log(instructions)

    return instructions
}

function findLocations(instructionsList: Instruction[]): Record<string, Location> {
    // This definitely isn't the most efficient or elegant algorithm but it will work
    // We're going to find the location of everything (or at least everything that we need to find the shovel, including lots of useless instructions)
    // Start by constructing a list of items we know the location of
    // Now, until we know the SHOVEL location, keep looping through the list of leftover instructions to see if we can add any locations to the list of known item locations

    const knownLocations: Record<string, Location> = {}

    while (knownLocations["SHOVEL"] === undefined) {
        instructionsList.forEach(instruction => {
            if (instruction.canCalculateLocation(Object.keys(knownLocations))) {
                knownLocations[instruction.id] = instruction.calculateLocation(knownLocations)
                console.log(instruction.id, " is at ", instruction.calculateLocation(knownLocations))
                instructionsList = instructionsList.filter(i => i.id != instruction.id)
            }
        })
    }

    return knownLocations
}

export function findLocationById(instructionList: Instruction[], id: string): Location {
    const locations = findLocations(instructionList)
    return locations[id]
}

export interface Location {
    x: number,
    y: number
}

abstract class Instruction {
    abstract canCalculateLocation(knownLocationIds: string[]): boolean
    abstract calculateLocation(knownLocations: Record<string, Location>): Location;
    readonly abstract id: string
}

export class BetweenInstruction extends Instruction {
    constructor(readonly id: string, readonly a: string, readonly b: string) { super() }

    canCalculateLocation(knownLocationIds: string[]): boolean {
        return knownLocationIds.includes(this.a) && knownLocationIds.includes(this.b)
    }

    calculateLocation(knownLocations: Record<string, Location>): Location {
        const aLocation = knownLocations[this.a]
        const bLocation = knownLocations[this.b]

        return {
            x: (Math.max(aLocation.x, bLocation.x) - Math.abs(aLocation.x - bLocation.x) / 2),
            y: (Math.max(aLocation.y, bLocation.y) - Math.abs(aLocation.y - bLocation.y) / 2)
        }

    }
}

export class RelativeLocationInstruction extends Instruction {
    constructor(readonly id: string, readonly a: string, readonly x: number, readonly y: number) { super() }

    canCalculateLocation(knownLocationIds: string[]): boolean {
        return knownLocationIds.includes(this.a)
    }

    calculateLocation(knownLocations: Record<string, Location>): Location {
        const aLocation = knownLocations[this.a]

        return {
            x: aLocation.x + this.x,
            y: aLocation.y + this.y
        }
    }
}

export class AbsoluteLocationInstruction extends Instruction {
    constructor(readonly id: string, readonly x: number, readonly y: number) { super() }

    canCalculateLocation(knownLocationIds: string[]): boolean {
        return true
    }

    calculateLocation(knownLocations: Record<string, Location>): Location {
        return {
            x: this.x,
            y: this.y
        }
    }
}

main()
