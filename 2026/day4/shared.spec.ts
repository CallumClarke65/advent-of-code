import { expect, test } from 'vitest'
import { minimumInstructionsForBarcode } from './shared'

const testBarcodes = [
    {
        barcode: 'rgbrgbrgbr',
        instructions: 3
    },
    {
        barcode: '?rv',
        instructions: 2
    },
    {
        barcode: 'o??v???y',
        instructions: 5
    },
    {
        barcode: '??bg?v??',
        instructions: 4
    },
    {
        barcode: '??b?????',
        instructions: 1
    },
    {
        barcode: '???',
        instructions: 1
    },
    {
        barcode: 'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r',
        instructions: 16
    }
]

test.each(testBarcodes)("minimumInstructionsForBarcode($barcode) should return $instructions", async ({ barcode, instructions }) => {
    expect(minimumInstructionsForBarcode(barcode)).toEqual(instructions)
})