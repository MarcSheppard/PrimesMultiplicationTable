import { generatePrimesMultiplicationTable, printTable } from './PrimesTable.js';

const input = process.argv[2];
if (!input) {
    console.error('Please provide an input.');
    process.exit(1);
}
const table = generatePrimesMultiplicationTable(parseInt(input));
console.log(printTable(table));