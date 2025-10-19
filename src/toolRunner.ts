import type OpenAI from 'openai'
import { example } from './tools/example'
import { otherExample } from './tools/other-example'

export const runTool = async (
  toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall,
  userMessage: string
) => {
  const input = {
    userMessage,
    toolArgs: JSON.parse(toolCall.function.arguments),
  }
  switch (toolCall.function.name) {
    case 'example_tool_name':
      return example(input)
    case 'other_example_tool_name':
      return otherExample(input)
    default:
      throw new Error(`Unknown tool: ${toolCall.function.name}`)
  }
}
