/**
 * Groups an array of strings into sub-arrays of anagrams.
 * @param {string[]} strs
 * @returns {string[][]}
 */
function groupAnagrams(strs) {
    const map = new Map();
  
    for (const str of strs) {
      // 1. Create a key by sorting the characters of the string
      // "eat" -> ["e", "a", "t"] -> ["a", "e", "t"] -> "aet"
      const sortedKey = str.split('').sort().join('');
  
      // 2. If the key doesn't exist, initialize it with an empty array
      if (!map.has(sortedKey)) {
        map.set(sortedKey, []);
      }
  
      // 3. Push the original string into the corresponding group
      map.get(sortedKey).push(str);
    }
  
    // 4. Return all the grouped values as an array of arrays
    return Array.from(map.values());
  }
  
  // Example usage:
  const input = ["eat", "tea", "tan", "ate", "nat", "bat"];
  console.log(groupAnagrams(input)); 
  // Output: [["eat","tea","ate"],["tan","nat"],["bat"]]