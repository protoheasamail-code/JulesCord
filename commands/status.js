const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n...[Truncated for length]';
            }

            await interaction.editReply({ content: `**Current Status (AGENTS.md):**\n\n${agentsContent}` });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not read AGENTS.md. Something went wrong.' });
        }
    },
};