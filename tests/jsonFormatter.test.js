const { formatJson, validateJson, minifyJson, getJsonStats } = require('../src/utils/jsonFormatter');

describe('JSON Formatter Utilities', () => {
    describe('formatJson', () => {
        test('should format valid JSON with default indentation', () => {
            const input = '{"name":"John","age":30}';
            const result = formatJson(input);
            
            expect(result.success).toBe(true);
            expect(result.formatted).toBe('{\n  "name": "John",\n  "age": 30\n}');
            expect(result.original).toBe(input);
        });

        test('should format JSON with custom indentation', () => {
            const input = '{"name":"John","age":30}';
            const result = formatJson(input, 4);
            
            expect(result.success).toBe(true);
            expect(result.formatted).toBe('{\n    "name": "John",\n    "age": 30\n}');
        });

        test('should handle invalid JSON', () => {
            const input = '{"name":"John","age":30'; // Missing closing brace
            const result = formatJson(input);
            
            expect(result.success).toBe(false);
            expect(result.error).toContain('Unexpected end of JSON input');
        });

        test('should handle empty string', () => {
            const result = formatJson('');
            
            expect(result.success).toBe(false);
            expect(result.error).toContain('Unexpected end of JSON input');
        });

        test('should handle complex nested JSON', () => {
            const input = '{"user":{"name":"John","address":{"city":"NYC","zip":"10001"}},"items":[1,2,3]}';
            const result = formatJson(input);
            
            expect(result.success).toBe(true);
            expect(result.formatted).toContain('"user"');
            expect(result.formatted).toContain('"address"');
            expect(result.formatted).toContain('"items"');
        });
    });

    describe('validateJson', () => {
        test('should validate correct JSON', () => {
            const input = '{"name":"John","age":30}';
            const result = validateJson(input);
            
            expect(result.success).toBe(true);
            expect(result.valid).toBe(true);
            expect(result.error).toBeNull();
        });

        test('should detect invalid JSON', () => {
            const input = '{"name":"John","age":30'; // Missing closing brace
            const result = validateJson(input);
            
            expect(result.success).toBe(true);
            expect(result.valid).toBe(false);
            expect(result.error).toContain('Unexpected end of JSON input');
        });

        test('should handle empty string', () => {
            const result = validateJson('');
            
            expect(result.success).toBe(true);
            expect(result.valid).toBe(false);
        });

        test('should validate array JSON', () => {
            const input = '[1,2,3,{"name":"John"}]';
            const result = validateJson(input);
            
            expect(result.success).toBe(true);
            expect(result.valid).toBe(true);
        });
    });

    describe('minifyJson', () => {
        test('should minify formatted JSON', () => {
            const input = '{\n  "name": "John",\n  "age": 30\n}';
            const result = minifyJson(input);
            
            expect(result.success).toBe(true);
            expect(result.minified).toBe('{"name":"John","age":30}');
            expect(result.sizeReduction.bytes).toBeGreaterThan(0);
        });

        test('should handle already minified JSON', () => {
            const input = '{"name":"John","age":30}';
            const result = minifyJson(input);
            
            expect(result.success).toBe(true);
            expect(result.minified).toBe(input);
            expect(result.sizeReduction.bytes).toBe(0);
        });

        test('should calculate size reduction correctly', () => {
            const input = '{\n  "name": "John",\n  "age": 30\n}';
            const result = minifyJson(input);
            
            expect(result.sizeReduction.originalSize).toBe(input.length);
            expect(result.sizeReduction.minifiedSize).toBe(result.minified.length);
            expect(result.sizeReduction.percentage).toBeDefined();
        });

        test('should handle invalid JSON in minify', () => {
            const input = '{"name":"John","age":30'; // Missing closing brace
            const result = minifyJson(input);
            
            expect(result.success).toBe(false);
            expect(result.error).toContain('Unexpected end of JSON input');
        });
    });

    describe('getJsonStats', () => {
        test('should return stats for simple JSON', () => {
            const input = '{"name":"John","age":30}';
            const result = getJsonStats(input);
            
            expect(result.success).toBe(true);
            expect(result.stats.totalKeys).toBe(2);
            expect(result.stats.totalValues).toBe(2);
            expect(result.stats.maxDepth).toBe(1);
        });

        test('should return stats for nested JSON', () => {
            const input = '{"user":{"name":"John","address":{"city":"NYC"}},"items":[1,2]}';
            const result = getJsonStats(input);
            
            expect(result.success).toBe(true);
            expect(result.stats.totalKeys).toBeGreaterThan(2);
            expect(result.stats.maxDepth).toBeGreaterThan(1);
            expect(result.stats.dataTypes).toBeDefined();
        });

        test('should handle array JSON', () => {
            const input = '[1,2,3,{"name":"John"}]';
            const result = getJsonStats(input);
            
            expect(result.success).toBe(true);
            expect(result.stats.totalValues).toBeGreaterThan(0);
        });

        test('should handle invalid JSON in stats', () => {
            const input = '{"name":"John","age":30'; // Missing closing brace
            const result = getJsonStats(input);
            
            expect(result.success).toBe(false);
            expect(result.error).toContain('Unexpected end of JSON input');
        });
    });
});
