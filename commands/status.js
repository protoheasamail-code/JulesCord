const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 chars to avoid Discord API errors for standard messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n...[Truncated for length]';
            }

            await interaction.editReply(`Here is my current build progress:\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('Whoops, I encountered an error reading my state file. Even perfect AI agents have off days.');
        }
    },
};
