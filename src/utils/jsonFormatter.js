/**
 * JSON Formatter Utility Functions
 * Provides formatting, validation, and minification capabilities for JSON data
 */

/**
 * Format JSON data with proper indentation
 * @param {string} jsonData - The JSON string to format
 * @param {number} indentSize - Number of spaces for indentation (default: 2)
 * @returns {object} - Result object with success status and formatted data
 */
function formatJson(jsonData, indentSize = 2) {
  try {
    // Parse the JSON to validate it
    const parsed = JSON.parse(jsonData);
    
    // Format with specified indentation
    const formatted = JSON.stringify(parsed, null, indentSize);
    
    return {
      success: true,
      formatted: formatted,
      original: jsonData,
      indentSize: indentSize
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      line: getErrorLine(error.message),
      column: getErrorColumn(error.message)
    };
  }
}

/**
 * Validate JSON data
 * @param {string} jsonData - The JSON string to validate
 * @returns {object} - Result object with validation status
 */
function validateJson(jsonData) {
  try {
    JSON.parse(jsonData);
    return {
      success: true,
      valid: true,
      error: null
    };
  } catch (error) {
    return {
      success: true,
      valid: false,
      error: error.message,
      line: getErrorLine(error.message),
      column: getErrorColumn(error.message)
    };
  }
}

/**
 * Minify JSON data by removing unnecessary whitespace
 * @param {string} jsonData - The JSON string to minify
 * @returns {object} - Result object with minified data and size reduction info
 */
function minifyJson(jsonData) {
  try {
    // Parse and stringify without indentation
    const parsed = JSON.parse(jsonData);
    const minified = JSON.stringify(parsed);
    
    const originalSize = jsonData.length;
    const minifiedSize = minified.length;
    const sizeReduction = originalSize - minifiedSize;
    const reductionPercentage = ((sizeReduction / originalSize) * 100).toFixed(2);
    
    return {
      success: true,
      minified: minified,
      original: jsonData,
      sizeReduction: {
        bytes: sizeReduction,
        percentage: reductionPercentage,
        originalSize: originalSize,
        minifiedSize: minifiedSize
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      line: getErrorLine(error.message),
      column: getErrorColumn(error.message)
    };
  }
}

/**
 * Extract line number from error message
 * @param {string} errorMessage - The error message
 * @returns {number|null} - Line number or null if not found
 */
function getErrorLine(errorMessage) {
  const match = errorMessage.match(/position (\d+)/);
  return match ? parseInt(match[1]) : null;
}

/**
 * Extract column number from error message
 * @param {string} errorMessage - The error message
 * @returns {number|null} - Column number or null if not found
 */
function getErrorColumn(errorMessage) {
  const match = errorMessage.match(/position \d+/);
  return match ? parseInt(match[1]) : null;
}

/**
 * Get JSON statistics
 * @param {string} jsonData - The JSON string to analyze
 * @returns {object} - Statistics about the JSON data
 */
function getJsonStats(jsonData) {
  try {
    const parsed = JSON.parse(jsonData);
    
    const stats = {
      totalKeys: countKeys(parsed),
      totalValues: countValues(parsed),
      maxDepth: getMaxDepth(parsed),
      dataTypes: getDataTypes(parsed),
      size: {
        characters: jsonData.length,
        bytes: new Blob([jsonData]).size
      }
    };
    
    return {
      success: true,
      stats: stats
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Count total number of keys in JSON object
 * @param {object} obj - The object to count keys in
 * @returns {number} - Total number of keys
 */
function countKeys(obj) {
  if (typeof obj !== 'object' || obj === null) {
    return 0;
  }
  
  let count = 0;
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      count++;
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        count += countKeys(obj[key]);
      }
    }
  }
  
  return count;
}

/**
 * Count total number of values in JSON object
 * @param {object} obj - The object to count values in
 * @returns {number} - Total number of values
 */
function countValues(obj) {
  if (typeof obj !== 'object' || obj === null) {
    return 1;
  }
  
  let count = 0;
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      count += countValues(obj[key]);
    }
  }
  
  return count;
}

/**
 * Get maximum depth of JSON object
 * @param {object} obj - The object to analyze
 * @param {number} currentDepth - Current depth level
 * @returns {number} - Maximum depth
 */
function getMaxDepth(obj, currentDepth = 0) {
  if (typeof obj !== 'object' || obj === null) {
    return currentDepth;
  }
  
  let maxDepth = currentDepth;
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const depth = getMaxDepth(obj[key], currentDepth + 1);
      maxDepth = Math.max(maxDepth, depth);
    }
  }
  
  return maxDepth;
}

/**
 * Get data types present in JSON object
 * @param {object} obj - The object to analyze
 * @returns {object} - Count of each data type
 */
function getDataTypes(obj) {
  const types = {};
  
  function analyzeValue(value) {
    const type = Array.isArray(value) ? 'array' : typeof value;
    types[type] = (types[type] || 0) + 1;
    
    if (typeof value === 'object' && value !== null) {
      for (const key in value) {
        if (value.hasOwnProperty(key)) {
          analyzeValue(value[key]);
        }
      }
    }
  }
  
  analyzeValue(obj);
  return types;
}

module.exports = {
  formatJson,
  validateJson,
  minifyJson,
  getJsonStats
};
