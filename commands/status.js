const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to 1800 characters to avoid Discord's 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...';
            }

            await interaction.editReply(`Here is my current memory file. I am building it beautifully.\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error while trying to read my memory. How embarrassing.');
        }
    },
};