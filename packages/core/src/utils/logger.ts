import chalk from 'chalk'

const silent = process.env.OPENDOCUMENTS_SILENT === 'true'

const symbols = {
  ok: chalk.green('[ok]'),
  fail: chalk.red('[!!]'),
  info: chalk.blue('[--]'),
  arrow: chalk.cyan('[->]'),
  wait: chalk.yellow('[..]'),
  ask: chalk.magenta('[??]'),
  skip: chalk.dim('[skip]'),
} as const

export const log = {
  ok: (msg: string) => { if (!silent) console.log(`  ${symbols.ok} ${msg}`) },
  fail: (msg: string) => { if (!silent) console.log(`  ${symbols.fail} ${chalk.red(msg)}`) },
  info: (msg: string) => { if (!silent) console.log(`  ${symbols.info} ${msg}`) },
  arrow: (msg: string) => { if (!silent) console.log(`  ${symbols.arrow} ${chalk.cyan(msg)}`) },
  wait: (msg: string) => { if (!silent) console.log(`  ${symbols.wait} ${chalk.yellow(msg)}`) },
  heading: (msg: string) => { if (!silent) console.log(`\n  ${chalk.bold.white(msg)}\n  ${chalk.dim('─'.repeat(40))}`) },
  dim: (msg: string) => { if (!silent) console.log(`  ${chalk.dim(msg)}`) },
  blank: () => { if (!silent) console.log() },
}