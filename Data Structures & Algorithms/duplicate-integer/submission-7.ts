class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numSet: Array<number> = [];

        for (const num of nums) {
            const findNum = nums.find((v) => v === num);
            if (!findNum) {
                numSet.push(num);
            }
            return true;
        }
        return false;
    }
}
