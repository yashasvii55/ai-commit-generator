#!/usr/bin/env node

import dotenv from "dotenv";
import OpenAI from "openai";
import chalk from "chalk";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const input = process.argv.slice(2).join(" ");

if (!input) {
  console.log(chalk.red("❌ Please provide a message"));
  process.exit(1);
}

console.log(chalk.yellow("⏳ Generating...\n"));

async function run() {
  try {
    const res = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `Generate exactly 3 conventional commit messages.
Rules:
- Use format: type: message
- Types must be one of: feat, fix, chore, refactor
- Each message must be on a new line
- Do NOT add explanations
- Do NOT add numbering
- Only output the 3 messages`,
        },
        {
          role: "user",
          content: input,
        },
      ],
    });

    console.log(chalk.green("✅ Commit Messages:\n"));
    console.log(res.choices[0].message.content);
  } catch (err) {
    console.log(chalk.red("❌ Error: " + err.message));
  }
}

run();