import { countBy, uniq } from 'lodash-es';
import { getPuzzleInput } from '../../aocClient.ts';
import { pairwise, sum } from '../../util/arrayUtils.ts';
import timeFn from '../../util/timeFn.ts';

const timedPart1 = timeFn(doPart1)
const timedPart2 = timeFn(doPart2);

const cycle = "roygbv".split("");

const rotateRight = <T>(arr: T[]) => arr.unshift(arr.pop()!);
const rotateLeft = <T>(arr: T[]) => arr.push(arr.shift()!);

const main = async () => {
  const allInput = await getPuzzleInput(2, 2026);
  const part1Expected = 3529;
  const part2Expected = 5815;
  
  const part1 = timedPart1(allInput);
  console.log('Part 1', part1 === part1Expected ? '✅' : '❌', part1);
  
  const part2 = timedPart2(allInput);
  console.log('Part 2', part2 === part2Expected ? '✅' : '❌', part2);
};

const countDistance = (input: string[]) => {
  return pairwise(input)
    .map(([left, right]) => [cycle.indexOf(left), cycle.indexOf(right)])
    .map(([left, right]) => {
      const diff = right - left;
      if (diff > 0) {
        // the next letter is after this in the cycle, so add that diff
        return diff;
      } else {
        // the next letter is before this in the cycle
        return diff + cycle.length
      }
    })
    .reduce(sum)
}

function doPart1(input: string) {
  const steps = countDistance(["r", ...input.split("")]);
  return steps;
};

function doPart2(input: string) {
  // count full cycles
  const lookup = countBy([cycle[0], ...input.split("")]);
  const fullCycles = cycle.map(ltr => (lookup[ltr] ?? 1) - 1).reduce(sum) * cycle.length;
  // shift "cycle" left 1, then sort input by index order
  let tempCycle = [
    ...cycle.slice(1, cycle.length),
    cycle[0]
  ]
  const smaller = uniq(input.split(""))
    .toSorted((a,b) => tempCycle.indexOf(b) - tempCycle.indexOf(a));
  
  const smallCount = countDistance(smaller);
  return smallCount + fullCycles;
};

main();