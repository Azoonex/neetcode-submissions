class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
         for (const char of s) {
      if (t.includes(char)) {
        return true;
      }
    }
    return false;
    }
}
