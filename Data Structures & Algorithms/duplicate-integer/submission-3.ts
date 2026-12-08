class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numMap = new Map<number, number>();

        for (const num of nums) {
            if (numMap.has(num)) {
                return false;
            }
            numMap.set(num, 1);
        }
        return true;
    }
}
