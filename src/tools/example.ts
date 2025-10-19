import fetch from 'node-fetch'
import { z } from 'zod'
import type { ToolFn } from '../../types'

export const exampleToolDefinition = {
  name: 'example_tool_name',
  parameters: z
    .object({})
    .describe(
      'Use this tool to do something'
    ),
}

type Args = z.infer<typeof exampleToolDefinition.parameters>

export const example: ToolFn<Args, string> = async ({
  toolArgs,
  userMessage,
}) => {
  const { data } = await fetch('someendpoint').then((res) =>
    res.json()
  )

  const relevantInfo = data.children.map((child: any) => ({
    title: child.data.title,
    link: child.data.url,
    subreddit: child.data.subreddit_name_prefixed,
    author: child.data.author,
    upvotes: child.data.ups,
  }))

  return JSON.stringify(relevantInfo, null, 2)
}
