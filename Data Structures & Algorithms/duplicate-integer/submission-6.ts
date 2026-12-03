class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numSet: Record<number, number> = {};

        for (const num of nums) {
            if (numSet[num]) {
                return true;
            }
            numSet[num] = 1;
        }
        return false;
    }
}
