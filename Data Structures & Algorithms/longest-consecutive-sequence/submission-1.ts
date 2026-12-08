class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
           const checkConsecutive = new Set(nums);
    let longSet = 0;

    for (const num of checkConsecutive) {
      if (!checkConsecutive.has(num - 1)) {
        let currentNum = num;
        let currentLength = 1;

        while (checkConsecutive.has(currentNum + 1)) {
          currentNum += 1;
          currentLength += 1;
        }
        longSet = Math.max(currentNum, currentLength);
      }
    }
    return longSet;
    }
}
