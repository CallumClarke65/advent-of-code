import { expect, test } from 'vitest'
import { parseInputIntoNodeList, Node, NodeList } from './part1'

const testNodeLists = [
    {
        rawInput: '7-8\n6-9,8\n1-4,6\n5-7,6,2\n9-2,4\n3-1\n8-3',
        nodelist: new NodeList([
            new Node(7, [5, 8]),
            new Node(6, [1, 5, 9, 8]),
            new Node(1, [4, 6, 3]),
            new Node(5, [7, 6, 2]),
            new Node(9, [2, 4, 6]),
            new Node(3, [1, 8]),
            new Node(8, [3, 6, 7])
        ]),
        middleNodeId: 6
    },
    {
        rawInput: '1-2,6\n2-1,3,7\n3-2,4,8\n4-3,5,9\n5-4,10\n6-1,7,11\n7-2,6,8,12\n8-3,7,9,13\n9-4,8,10,14\n10-5,9,15\n11-6,12,16\n12-7,11,13,17\n13-8,12,14,18\n14-9,13,15,19\n15-10,14,20\n16-11,17,21\n17-12,16,18,22\n18-13,17,19,23\n19-14,18,20,24\n20-15,19,25\n21-16,22\n22-17,21,23\n23-18,22,24\n24-19,23,25\n25-20,24',
        middleNodeId: 13
    }
]

test.each(testNodeLists)("findMiddleNodeId should correctly find the middle node ID", async ({ rawInput, middleNodeId }) => {
    const nodeList = parseInputIntoNodeList(rawInput)
    expect(nodeList.findMiddleNodeId()).toEqual(middleNodeId)
})
