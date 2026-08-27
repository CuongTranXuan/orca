import assert from 'node:assert/strict'
import test from 'node:test'
import { getPackageManagerInvocation } from './package-manager-invocation.mjs'

test('passes a standalone package-manager executable directly', () => {
  assert.deepEqual(
    getPackageManagerInvocation({
      npmExecPath: '/usr/local/bin/pnpm',
      platform: 'linux',
      scriptName: 'build:computer-macos',
      nodePath: '/usr/bin/node',
    }),
    {
      command: '/usr/local/bin/pnpm',
      args: ['run', 'build:computer-macos'],
    },
  )
})

test('runs JavaScript package-manager entrypoints with Node', () => {
  assert.deepEqual(
    getPackageManagerInvocation({
      npmExecPath: '/usr/local/lib/node_modules/npm/bin/npm-cli.js',
      platform: 'linux',
      scriptName: 'build:computer-macos',
      nodePath: '/usr/bin/node',
    }),
    {
      command: '/usr/bin/node',
      args: ['/usr/local/lib/node_modules/npm/bin/npm-cli.js', 'run', 'build:computer-macos'],
    },
  )
})

test('uses the platform pnpm command when no executable path is provided', () => {
  assert.deepEqual(
    getPackageManagerInvocation({
      platform: 'win32',
      scriptName: 'build:keyboard-layout-macos',
    }),
    {
      command: 'pnpm.cmd',
      args: ['run', 'build:keyboard-layout-macos'],
    },
  )
})
