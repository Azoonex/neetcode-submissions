class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
          if(s.length !== t.length){
      return false
    }
          const result = [];
    for (const char of s) {
      if (t.includes(char)) {
        result.push(true);
      } else {
        result.push(false);
      }
    }
    return result.every(is => is === true);
    }
}
