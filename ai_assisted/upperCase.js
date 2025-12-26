/**
 * Converts a string to title case.
 * @param {string} input 
 * @returns {string}
 */
function toTitleCase(input) {
    if (!input) return "";
  
    return input
      .toLowerCase()
      .split(' ')
      .map(word => {
        // Handle potential empty strings from multiple spaces
        if (word.length === 0) return "";
        
        // Capitalize first char and concatenate the rest
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(' ');
  }
  
  // Example usage:
  console.log(toTitleCase("the quick bROWN fox")); // "The Quick Brown Fox"
  console.log(toTitleCase("javascript is fun"));   // "Javascript Is Fun"