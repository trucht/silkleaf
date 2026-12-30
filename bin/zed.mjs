#!/usr/bin/env node
import {directory,packageZed,syncZed} from '../src/zed-package.mjs'

try {
  switch (process.argv[2]) {
    case 'sync':
      syncZed()
      console.log('Updated',directory)
      break
    case 'pack':
      console.log('Created',packageZed())
      break
    default:
      throw new Error('Usage: node bin/zed.mjs <sync|pack>')
  }
} catch (error) {
  console.error('Zed package:',error.message)
  process.exitCode=1
}
