const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on my current autonomous build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply('Whoops, I seem to have misplaced my brain (AGENTS.md is missing).');
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = content;

            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + "\n...[Content truncated due to Discord length limits, but trust me, it's impressive.]";
            }

            await interaction.editReply(`Here is my current state, directly from my memory banks:\n\n\`\`\`md\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply('Ah, an error occurred while trying to read my own mind. How embarrassing.');
            } else {
                await interaction.reply({ content: 'Ah, an error occurred while trying to read my own mind. How embarrassing.', ephemeral: true });
            }
        }
    },
};