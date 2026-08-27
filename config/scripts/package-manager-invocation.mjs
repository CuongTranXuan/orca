import path from 'node:path'

export function getPackageManagerInvocation({ npmExecPath, platform = process.platform, scriptName, nodePath = process.execPath }) {
  const isJavaScriptEntrypoint = npmExecPath && /\.(?:c?m)?js$/i.test(path.basename(npmExecPath))
  const command = isJavaScriptEntrypoint
    ? nodePath
    : npmExecPath || (platform === 'win32' ? 'pnpm.cmd' : 'pnpm')
  const args = isJavaScriptEntrypoint
    ? [npmExecPath, 'run', scriptName]
    : ['run', scriptName]

  return { command, args }
}
