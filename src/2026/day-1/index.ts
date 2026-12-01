import { getPuzzleInput } from '../../aocClient.ts';
import { multiply } from '../../util/arrayUtils.ts';
import timeFn from '../../util/timeFn.ts';
import { countBy } from "lodash-es";

const timedPart1 = timeFn(doPart1)
const timedPart2 = timeFn(doPart2);

const main = async () => {
  const allInput = await getPuzzleInput(1, 2026);
  const part1Expected = 76923790;
  const part2Expected = 117046800;
  
  const part1 = timedPart1(allInput);
  console.log('Part 1', part1 === part1Expected ? '✅' : '❌', part1);
  
  const part2 = timedPart2(allInput);
  console.log('Part 2', part2 === part2Expected ? '✅' : '❌', part2);
};

const ascending = (a: [string, number], b: [string, number]) => a[1] - b[1];
const descending = (a: [string, number], b: [string, number]) => b[1] - a[1];

function doPart1(input: string) {
  const listOfNumbers = input.split("\n").map(line => parseInt(line, 10));
  const result = Object.entries(countBy(listOfNumbers))
    .sort(descending)
    .slice(0,3)
    .map(([key]) => parseInt(key, 10))
    .reduce(multiply)
  return result;
};

function doPart2(input: string) {
  const list = input.split("\n").map(line => parseInt(line, 10));
  const result = Object.entries(countBy(list))
    .sort(ascending)
    .slice(0,3)
    .map(([key]) => parseInt(key, 10))
    .reduce(multiply)
  return result;
};

main();