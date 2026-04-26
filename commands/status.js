const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'Could not read AGENTS.md.';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to avoid exceeding Discord's 2000 character limit (leaving room for markdown)
            const maxLength = 1800;
            if (agentsContent.length > maxLength) {
                agentsContent = agentsContent.substring(0, maxLength) + '\n\n... (truncated)';
            }

            await interaction.editReply(`Here is my current status, straight from my memory:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
