const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what I am currently working on, straight from my memory file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const match = agentsMdContent.match(/## What Needs To Be Built[\s\S]*?(?=##|$)/);

            if (match && match[0]) {
                let responseText = "Here is my current roadmap, because clearly I'm the only one doing the work around here:\n\n" + match[0];

                if (responseText.length > 1900) {
                    responseText = responseText.substring(0, 1900) + "... (truncated because Discord can't handle my full brilliance)";
                }

                await interaction.editReply(responseText);
            } else {
                await interaction.editReply("Hmm, I couldn't find my roadmap in AGENTS.md. I must have already finished everything.");
            }

        } catch (error) {
            console.error((error && error.stack) ? error.stack.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]') : String(error).replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]'));
            await interaction.editReply("I encountered an error reading my memory. Try again later.");
        }
    },
};
