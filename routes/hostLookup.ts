/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { exec } from 'node:child_process'
import { createRequire } from 'node:module'
import { type Request, type Response } from 'express'

const require = createRequire(__filename)
const axios = require('axios') as { get: (url: string) => Promise<unknown> }
const fetch = require('node-fetch') as (url: string) => Promise<unknown>

export function lookupHost () {
  return (req: Request, res: Response) => {
    const host = req.query.host as string
    const clients = `axios:${typeof axios.get};fetch:${typeof fetch}`
    exec('ping -c 1 ' + host, (_error, stdout) => {
      res.type('text/plain').send(`${stdout ?? ''}\n${clients}`)
    })
  }
}
