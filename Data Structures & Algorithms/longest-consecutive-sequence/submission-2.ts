class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const numSet = new Set(nums);
        let longest = 0;

        for (const num of numSet) {
            // ۲. آیا این عدد شروع یک توالی جدید است؟
            // (یعنی عدد قبلی‌اش در ست وجود ندارد؟)
            if (!numSet.has(num - 1)) {
                let currentNum = num;
                let currentLength = 1;

                // ۳. تا جایی که عدد بعدی وجود دارد، زنجیره را می‌شماریم
                while (numSet.has(currentNum + 1)) {
                    currentNum += 1;
                    currentLength += 1;
                }

                // ۴. به‌روزرسانی بیشترین طول پیدا شده
                longest = Math.max(longest, currentLength);
            }
        }

        return longest;
    }
}
