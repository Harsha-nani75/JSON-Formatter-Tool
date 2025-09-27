const express = require('express');
const { formatJson, validateJson, minifyJson } = require('../utils/jsonFormatter');

const router = express.Router();

// Format JSON endpoint
router.post('/format', (req, res) => {
  try {
    const { jsonData, indentSize = 2 } = req.body;
    
    if (!jsonData) {
      return res.status(400).json({ 
        error: 'JSON data is required',
        success: false 
      });
    }

    const result = formatJson(jsonData, indentSize);
    
    if (result.success) {
      res.json({
        success: true,
        formatted: result.formatted,
        original: result.original
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.error,
        line: result.line,
        column: result.column
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Validate JSON endpoint
router.post('/validate', (req, res) => {
  try {
    const { jsonData } = req.body;
    
    if (!jsonData) {
      return res.status(400).json({ 
        error: 'JSON data is required',
        success: false 
      });
    }

    const result = validateJson(jsonData);
    
    res.json({
      success: result.success,
      valid: result.valid,
      error: result.error,
      line: result.line,
      column: result.column
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Minify JSON endpoint
router.post('/minify', (req, res) => {
  try {
    const { jsonData } = req.body;
    
    if (!jsonData) {
      return res.status(400).json({ 
        error: 'JSON data is required',
        success: false 
      });
    }

    const result = minifyJson(jsonData);
    
    if (result.success) {
      res.json({
        success: true,
        minified: result.minified,
        original: result.original,
        sizeReduction: result.sizeReduction
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.error,
        line: result.line,
        column: result.column
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

module.exports = router;
