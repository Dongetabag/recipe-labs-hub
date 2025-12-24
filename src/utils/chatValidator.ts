/**
 * Chat System Validation Utilities
 *
 * Use these functions to validate your chat system setup
 */

import { geminiService } from '../services/geminiService';

export interface ValidationResult {
  success: boolean;
  message: string;
  details?: any;
}

/**
 * Validates the API key
 */
export async function validateApiKey(): Promise<ValidationResult> {
  try {
    const isValid = await geminiService.validateApiKey();

    if (isValid) {
      return {
        success: true,
        message: 'API key is valid and working',
      };
    } else {
      return {
        success: false,
        message: 'API key is invalid or not working',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: 'Error validating API key',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Tests basic text messaging
 */
export async function testTextMessage(): Promise<ValidationResult> {
  try {
    const response = await geminiService.sendTextMessage('Hello! Please respond with "OK".');

    if (response.error) {
      return {
        success: false,
        message: 'Text message failed',
        details: response.error,
      };
    }

    if (response.text) {
      return {
        success: true,
        message: 'Text messaging is working',
        details: `Response: ${response.text.substring(0, 100)}...`,
      };
    }

    return {
      success: false,
      message: 'No response received',
    };
  } catch (error) {
    return {
      success: false,
      message: 'Error testing text message',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Tests streaming functionality
 */
export async function testStreaming(): Promise<ValidationResult> {
  try {
    let chunks = 0;
    let hasError = false;
    let errorMessage = '';

    for await (const chunk of geminiService.sendMessageStream('Count from 1 to 5.')) {
      if (chunk.error) {
        hasError = true;
        errorMessage = chunk.error;
        break;
      }
      if (chunk.chunk) {
        chunks++;
      }
      if (chunk.done) {
        break;
      }
    }

    if (hasError) {
      return {
        success: false,
        message: 'Streaming failed',
        details: errorMessage,
      };
    }

    if (chunks > 0) {
      return {
        success: true,
        message: 'Streaming is working',
        details: `Received ${chunks} chunks`,
      };
    }

    return {
      success: false,
      message: 'No streaming data received',
    };
  } catch (error) {
    return {
      success: false,
      message: 'Error testing streaming',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Checks localStorage availability
 */
export function testLocalStorage(): ValidationResult {
  try {
    const testKey = '__chat_storage_test__';
    localStorage.setItem(testKey, 'test');
    const value = localStorage.getItem(testKey);
    localStorage.removeItem(testKey);

    if (value === 'test') {
      return {
        success: true,
        message: 'localStorage is available',
      };
    }

    return {
      success: false,
      message: 'localStorage is not working correctly',
    };
  } catch (error) {
    return {
      success: false,
      message: 'localStorage is not available',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Runs all validation tests
 */
export async function runAllValidations(): Promise<Record<string, ValidationResult>> {
  console.log('Running chat system validations...');

  const results: Record<string, ValidationResult> = {
    localStorage: testLocalStorage(),
    apiKey: await validateApiKey(),
  };

  // Only run further tests if API key is valid
  if (results.apiKey.success) {
    results.textMessage = await testTextMessage();
    results.streaming = await testStreaming();
  } else {
    results.textMessage = {
      success: false,
      message: 'Skipped - API key validation failed',
    };
    results.streaming = {
      success: false,
      message: 'Skipped - API key validation failed',
    };
  }

  return results;
}

/**
 * Prints validation results to console
 */
export function printValidationResults(results: Record<string, ValidationResult>): void {
  console.log('\n=== Chat System Validation Results ===\n');

  for (const [test, result] of Object.entries(results)) {
    const status = result.success ? '✅' : '❌';
    console.log(`${status} ${test}: ${result.message}`);
    if (result.details) {
      console.log(`   Details: ${result.details}`);
    }
  }

  console.log('\n======================================\n');

  const allPassed = Object.values(results).every(r => r.success);
  if (allPassed) {
    console.log('🎉 All validations passed! Chat system is ready to use.');
  } else {
    console.log('⚠️ Some validations failed. Please check the details above.');
  }
}

/**
 * Quick validation check (call this in your app initialization)
 */
export async function quickValidation(): Promise<boolean> {
  const apiKeyValid = await validateApiKey();
  const storageValid = testLocalStorage();

  if (!apiKeyValid.success) {
    console.error('❌ Chat system error: Invalid API key');
    return false;
  }

  if (!storageValid.success) {
    console.warn('⚠️ Chat system warning: localStorage not available (history will not persist)');
  }

  console.log('✅ Chat system initialized successfully');
  return true;
}
