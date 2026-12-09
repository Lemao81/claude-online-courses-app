import { type ChildProcess, spawn } from 'node:child_process'
import { once } from 'node:events'
import { setTimeout } from 'node:timers/promises'
import { clerkSetup } from '@clerk/testing/playwright'
import { PgBoss } from 'pg-boss'
import { imageBucket, videoBucket } from '@/constants'
import { assetDeleteQueue } from '@/server/jobs/queues'
import { startTestContainers } from '@/test/containers'
import {
  devServerPollIntervalMs,
  devServerStartTimeoutMs,
  e2eBaseUrl,
  e2ePort,
} from './e2e-constants'
import { lookUpE2eUsers } from './e2e-users'

async function stopDevServer(devServer: ChildProcess): Promise<void> {
  if (devServer.exitCode !== null || devServer.signalCode !== null) {
    return
  }

  const exited = once(devServer, 'exit')
  devServer.kill()
  await exited
}

async function waitForDevServer(devServer: ChildProcess): Promise<void> {
  const deadline = Date.now() + devServerStartTimeoutMs

  while (Date.now() < deadline) {
    if (devServer.exitCode !== null) {
      throw new Error(`The e2e dev server exited with code ${devServer.exitCode}`)
    }

    const response = await fetch(e2eBaseUrl).catch(() => null)

    if (response?.ok) {
      return
    }

    await setTimeout(devServerPollIntervalMs)
  }

  throw new Error(`The e2e dev server did not respond at ${e2eBaseUrl}`)
}

async function installJobQueue(connectionString: string): Promise<void> {
  const boss = new PgBoss({ connectionString, supervise: false, schedule: false })

  await boss.start()
  try {
    await boss.createQueue(assetDeleteQueue)
  } finally {
    await boss.stop()
  }
}

async function startDevServer(): Promise<ChildProcess> {
  if (await fetch(e2eBaseUrl).catch(() => null)) {
    throw new Error(`Port ${e2ePort} is already in use; stop whatever serves ${e2eBaseUrl}`)
  }

  const devServer = spawn(
    process.execPath,
    ['node_modules/vite/bin/vite.js', 'dev', '--port', String(e2ePort), '--strictPort'],
    { env: { ...process.env, E2E: '1' }, stdio: ['ignore', 'ignore', 'inherit'] },
  )

  try {
    await waitForDevServer(devServer)
  } catch (error) {
    await stopDevServer(devServer)
    throw error
  }

  return devServer
}

export default async function globalSetup(): Promise<() => Promise<void>> {
  await clerkSetup()
  await lookUpE2eUsers()

  const containers = await startTestContainers(e2eBaseUrl)

  Object.assign(process.env, containers.env)

  try {
    const { ensureBucket } = await import('@/server/storage/operations')

    await Promise.all([
      ensureBucket(imageBucket),
      ensureBucket(videoBucket),
      installJobQueue(containers.env.DATABASE_URL),
    ])

    const devServer = await startDevServer()

    return async () => {
      await stopDevServer(devServer)
      await containers.stop()
    }
  } catch (error) {
    await containers.stop()
    throw error
  }
}
