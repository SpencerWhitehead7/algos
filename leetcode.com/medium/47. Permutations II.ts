// Given a collection of numbers, nums, that might contain duplicates, return all possible unique permutations in any order.

// Example 1:

// Input: nums = [1,1,2]
// Output:
// [[1,1,2],
//  [1,2,1],
//  [2,1,1]]
// Example 2:

// Input: nums = [1,2,3]
// Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// Constraints:

// 1 <= nums.length <= 8
// -10 <= nums[i] <= 10

// from bottom to top, each of these is slightly more optimized than the previous
// except the final one, which is just a more readable refactor of the previous
const permuteUnique = (nums: number[]): number[][] => {
  const counts = Array.from<number>({ length: 21 }).fill(0)
  for (let i = 0; i < nums.length; i++) {
    counts[nums[i] + 10] += 1
  }
  const nonZeroCounts: number[] = []
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] === 0) continue

    nonZeroCounts.push(i - 10, counts[i]) // value, count
  }

  const permutations: number[][] = []
  const base: number[] = []

  const build = () => {
    if (base.length === nums.length) {
      permutations.push([...base])
      return
    }

    for (let i = 0; i < nonZeroCounts.length; i += 2) {
      if (nonZeroCounts[i + 1] === 0) continue

      base.push(nonZeroCounts[i])
      build()
      base.pop()
      nonZeroCounts[i + 1]++
    }
  }

  build()

  return permutations
}

const permuteUniqueBacktrackPrefilter = (nums: number[]): number[][] => {
  const counts = Array.from<number>({ length: 21 }).fill(0)
  for (let i = 0; i < nums.length; i++) counts[nums[i] + 10] += 1

  const nonZeroCounts = []
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] === 0) continue

    nonZeroCounts.push(i - 10, counts[i]) // value, count
  }

  return buildPermutationsBacktrackPrefilter([], nonZeroCounts)
}

const buildPermutationsBacktrackPrefilter = (
  base: number[],
  counts: number[],
  permutations: number[][] = [],
): number[][] => {
  const startingPermutationsLength = permutations.length

  for (let i = 0; i < counts.length; i += 2) {
    if (counts[i + 1] === 0) continue

    counts[i + 1]--
    base.push(counts[i])
    buildPermutationsBacktrackPrefilter(base, counts, permutations)
    base.pop()
    counts[i + 1]++
  }

  if (permutations.length === startingPermutationsLength) {
    permutations.push([...base])
  }

  return permutations
}

const permuteUniqueBacktrack = (nums: number[]): number[][] => {
  const counts = Array.from<number>({ length: 21 }).fill(0)
  for (let i = 0; i < nums.length; i++) counts[nums[i] + 10] += 1

  return buildPermutationsBacktrack([], counts)
}

const buildPermutationsBacktrack = (
  base: number[],
  counts: number[],
  permutationsSoFar: number[][] = [],
): number[][] => {
  const startingPermutationsSoFarLength = permutationsSoFar.length

  for (let i = 0; i < counts.length; i++) {
    if (counts[i] === 0) continue
    counts[i]--
    base.push(i)
    buildPermutationsBacktrack(base, counts, permutationsSoFar)
    base.pop()
    counts[i]++
  }

  if (permutationsSoFar.length === startingPermutationsSoFarLength)
    permutationsSoFar.push(base.map((v) => v - 10))

  return permutationsSoFar
}

const permuteUniqueImmutable = (nums: number[]): number[][] => {
  const counts = Array.from<number>({ length: 21 }).fill(0)
  for (let i = 0; i < nums.length; i++) counts[nums[i] + 10] += 1

  return buildPermutationsImmutable([], counts)
}

const buildPermutationsImmutable = (
  base: number[],
  counts: number[],
): number[][] => {
  const permutations = []
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] === 0) continue
    const copy = [...counts]
    copy[i]--
    permutations.push(...buildPermutationsImmutable([...base, i], copy))
  }

  return permutations.length > 0 ? permutations : [base.map((v) => v - 10)]
}
