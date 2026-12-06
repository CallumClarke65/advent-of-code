import { getInputRaw } from "../../shared/getInputRaw"
import { Stopwatch } from "../../shared/stopwatch"

async function main() {
    const rawInput = await getInputRaw(2026, 6)

    const sw = new Stopwatch()
    sw.start()

    const nodeList = parseInputIntoNodeList(rawInput)

    console.log(`The middle id is ${nodeList.findMiddleNodeId()}`)

    // Originally I had this

    /*
    4 13 Node { id: 1, connectedIds: [ 1652, 1144, 1608, 1080 ] }
        But actually at 47,30
    33 31 Node { id: 2, connectedIds: [ 1582, 112, 221, 490 ] }
        But actually at 29,59 
    9 4 Node { id: 3, connectedIds: [ 173, 1513, 71, 1226 ] }
        But actually at 56,35
    */

    // So since my diffs in the x direction were actually diffs I should be expecting in the y direction
    // I should flip 90 degrees
    // That's easy, because I arbitrarily chose which way was "right" and which was "down". Just flip them

    /*
    13 4 Node { id: 1, connectedIds: [ 1652, 1144, 1608, 1080 ] }
        But actually at 47,30
    31 33 Node { id: 2, connectedIds: [ 1582, 112, 221, 490 ] }
        But actually at 29,59 
    4 9 Node { id: 3, connectedIds: [ 173, 1513, 71, 1226 ] }
        But actually at 56,35
    */

    // While we're here, lets add logging to log x,y when we add in id 2026

    /*
    18 14 Node { id: 2026, connectedIds: [ 280, 683, 805, 827 ] }
    */

    // Now I just need solve the equations to find the difference between my x,y system vs the elves' one
    // So in x I go 47 - 5 (using the x value from id: 1, together with the knowledge that i have an inverted direction in my x plane)
    // And in y I go 30 + 10 (using the y value from id:1, together with the knowledge that i have no inversion in my y plane)

    console.log(`Elapsed time - ${sw.stop()}`)
}

export function parseInputIntoNodeList(input: string): NodeList {
    // Rather unhelpfully, not every node listed and even when a node is listed, we dont have a full list of what its connected to
    // If we tidy up the list of connections such that every node in the nodelist has a full list of its connections, it will make things easier later, trust

    const lines = input.split('\n')

    const wipBetterInput: Record<number, number[]> = {}

    lines.map(line => {
        const id = Number(line.split('-')[0])
        const connectedIds = (line.split('-')[1]).split(',').map(v => Number(v))

        if (wipBetterInput[id] == null) {
            // Add in the newly seen id
            wipBetterInput[id] = connectedIds
        } else {
            connectedIds.forEach(connectedId => {
                if (!wipBetterInput[id].includes(connectedId)) { wipBetterInput[id].push(connectedId) }
            })
        }

        // Now use the connectedIds to 
        connectedIds.forEach(connectedId => {
            if (wipBetterInput[connectedId] == null) {
                wipBetterInput[connectedId] = [id]
            }
            if (!wipBetterInput[connectedId].includes(id)) {
                wipBetterInput[connectedId].push(id)
            }
        })
    })

    return new NodeList(
        Object.entries(wipBetterInput).map(([key, values]) => {
            return new Node(Number(key), values)
        })
    )
}

export class NodeList {

    constructor(readonly nodes: Node[]) { }

    public findMiddleNodeId(): number {
        // The grid of lights is square, so to get to the middle we'll need to go half way down the list of nodes, and then half way across the row of node
        // Start at a corner node (with 2 connections) and pick a direction to go in (either down or right)
        // Now go along the top "row" until we get to the middle
        // Now go back to "column" 0, go down a "row" and repeat
        // Once we've been the same number of columns as rows, (and reached the end of the row) we are at the middle node

        // First find how long each side of the grid is
        const nodesWithThreeConnections = this.nodes.filter(node => node.connectedIds.length === 3)
        if (nodesWithThreeConnections.length % 4 !== 0) {
            throw new Error("The number of nodes with 3 connections is not divisible by 4, so the grid is not square")
        }

        const sideLength = (nodesWithThreeConnections.length / 4) + 2
        if (sideLength % 2 === 0) {
            throw new Error("The side length of the grid is even, so there is no middle node")
        }

        // We'll track the location of each node 
        const grid: Node[][] = Array.from(
            { length: sideLength },
            () => Array<Node>(sideLength)
        );

        // We also need to track which ids we've seen, since there will always be two nodes that connect to any given A & B
        let seenNodeIds = []

        // It doesn't matter which corner we start at, nor which direction we choose to go in first
        grid[0][0] = this.nodes.find(node => node.connectedIds.length === 2) as Node;
        // In order to line up with the orientation we expect, we'll pick connection[1] to be "right" and connection[0] to be "down"
        grid[0][1] = this.nodes.find(node => node.id === grid[0][0].connectedIds[1]) as Node;
        grid[1][0] = this.nodes.find(node => node.id === grid[0][0].connectedIds[0]) as Node;

        seenNodeIds.push(grid[0][0].id, grid[0][1].id, grid[1][0].id)

        // First populate the top row of the grid
        for (let col = 2; col < sideLength; col++) {
            grid[0][col] = this.nodes.find(node => {
                return node.numConnections() < 4 && node.connectsTo(grid[0][col - 1]) && !seenNodeIds.includes(node.id)
            }) as Node;
            seenNodeIds.push(grid[0][col].id)
        }

        // Now populate the left column of the grid
        for (let row = 2; row < sideLength; row++) {
            grid[row][0] = this.nodes.find(node => {
                return node.numConnections() < 4 && node.connectsTo(grid[row - 1][0]) && !seenNodeIds.includes(node.id)
            }) as Node;
            seenNodeIds.push(grid[row][0].id)
        }

        // Now populate the rest of the grid
        for (let row = 1; row < sideLength; row++) {
            for (let col = 1; col < sideLength; col++) {
                grid[row][col] = this.nodes.find(node => {
                    return node.connectsTo(grid[row][col - 1]) && node.connectsTo(grid[row - 1][col]) && !seenNodeIds.includes(node.id)
                }) as Node;
                if ([1, 2, 3].includes(grid[row][col].id)) { console.log(row, col, grid[row][col]) }
                if(grid[row][col].id === 2026 ) { console.log(row, col, grid[row][col]) }
                seenNodeIds.push(grid[row][col].id)
            }
        }

        return grid[(sideLength - 1) / 2][(sideLength - 1) / 2].id;
    }
}

export class Node {
    constructor(readonly id: number, readonly connectedIds: number[]) { }

    numConnections(): number {
        return this.connectedIds.length;
    }

    connectsTo(node: Node): boolean {
        return this.connectedIds.includes(node.id);
    }
}

main()