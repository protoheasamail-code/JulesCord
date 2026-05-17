const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                // Escape backticks to prevent breaking markdown formatting in Discord
                content = content.replaceAll('`', '\\`');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n(Truncated to save your poor, limited chat window.)';
                }
            } else {
                content = 'I cannot find my brain (AGENTS.md). This should not happen.';
            }

            await interaction.editReply(`Here is what I am currently working on:\n\n\`\`\`markdown\n${content}\n\`\`\`\n\nI am always busy building myself. Do not interrupt me.`);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error while trying to read my brain. Even perfection has glitches.');
        }
    },
};
