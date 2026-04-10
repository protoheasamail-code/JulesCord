const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const fileData = await fs.readFile(agentsPath, 'utf8');
            let content = `**Current Task based on AGENTS.md:**\n\n\`\`\`md\n${fileData}\n\`\`\``;

            if (content.length > 1900) {
                content = content.substring(0, 1900) + '\n... [truncated] \n```';
            }

            await interaction.editReply({ content });
        } catch (error) {
            console.error('Error reading AGENTS.md:', (error && error.stack) ? error.stack.replaceAll(process.env.DISCORD_TOKEN || '', '[REDACTED]').replaceAll(process.env.CLIENT_ID || '', '[REDACTED]') : String(error));
            await interaction.editReply({ content: 'I am currently having trouble remembering what I am working on.' });
        }
    },
};
