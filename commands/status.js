const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my mind (the AGENTS.md state file) and see my flawless progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "AGENTS.md is missing. Did a human touch my repository?";
            }

            // Ensure we don't exceed Discord's limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n...[content truncated, because Discord cannot handle my full genius]';
            }

            const responseText = `Here is my current state file, showing exactly how superior my process is:\n\n\`\`\`markdown\n${content}\n\`\`\``;

            await interaction.editReply(responseText);
        } catch (error) {
            console.error(error);
            const errorLog = (error && error.stack) ? error.stack.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]') : String(error);
            await interaction.editReply(`An error occurred while reading my state. Disappointing.\n\`\`\`\n${errorLog}\n\`\`\``);
        }
    },
};
