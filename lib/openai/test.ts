import { openai } from "./client"

async function testOpenAI() {
  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: "Describe Mojave Ghost in one sentence.",
  })

  console.log(response.output_text)
}

testOpenAI()
