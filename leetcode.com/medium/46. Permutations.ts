// Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.

// Example 1:

// Input: nums = [1,2,3]
// Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
// Example 2:

// Input: nums = [0,1]
// Output: [[0,1],[1,0]]
// Example 3:

// Input: nums = [1]
// Output: [[1]]

// Constraints:

// 1 <= nums.length <= 6
// -10 <= nums[i] <= 10
// All the integers of nums are unique.

const permute = (nums: number[]): number[][] => {
  const SEEN_FLAG = Infinity

  const permutations: number[][] = []
  const base: number[] = []

  const build = () => {
    if (base.length === nums.length) {
      permutations.push([...base])
      return
    }

    for (let i = 0; i < nums.length; i++) {
      const num = nums[i]
      if (num !== SEEN_FLAG) {
        base.push(num)
        nums[i] = SEEN_FLAG
        build()
        base.pop()
        nums[i] = num
      }
    }
  }

  build()

  return permutations
}
