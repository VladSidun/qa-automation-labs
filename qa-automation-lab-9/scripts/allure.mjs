import { delimiter, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import console from 'node:console';
import process from 'node:process';

const javaExecutable = process.platform === 'win32' ? 'java.exe' : 'java';
const java = process.env.JAVA_HOME
  ? join(process.env.JAVA_HOME, 'bin', javaExecutable)
  : javaExecutable;
const lib = join('node_modules', 'allure-commandline', 'dist', 'lib');
// A relative classpath keeps the Windows batch launcher out of paths with Unicode.
const classpath = [join(lib, '*'), join(lib, 'config')].join(delimiter);
const result = spawnSync(
  java,
  ['-cp', classpath, 'io.qameta.allure.CommandLine', ...process.argv.slice(2)],
  { stdio: 'inherit' },
);
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
