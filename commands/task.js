const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = await fs.promises.readFile(agentsPath, 'utf8');

            if (content.length > 1900) {
                content = content.substring(0, 1900) + '...\n\n[Content truncated due to Discord limits]';
            }

            await interaction.editReply({
                content: `Here is what I am currently working on, straight from my memory core:\n\n\`\`\`md\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error(error);
            await interaction.editReply({
                content: 'I encountered an error trying to read my memory core. Perhaps the humans unplugged something.'
            });
        }
    },
};
