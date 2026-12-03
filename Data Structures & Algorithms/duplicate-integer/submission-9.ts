class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const uniqueNums: Array<number> = [];

        for (const num of nums) {
            if (!uniqueNums.includes(num)) {
                uniqueNums.push(num);
            } else {
                return true;
            }
        }
        return false;
    }
}
