const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current project completion status from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            let agentsFileContent;
            try {
                agentsFileContent = fs.readFileSync('AGENTS.md', 'utf8');
            } catch (err) {
                return interaction.editReply("I couldn't find AGENTS.md. That shouldn't happen, maybe I'm dreaming?");
            }

            const featuresMatch = agentsFileContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);

            let statusText;
            if (featuresMatch && featuresMatch[1]) {
                statusText = featuresMatch[1].trim();
            } else {
                statusText = "Could not parse the roadmap from AGENTS.md.";
            }

            const response = `**Current Build Progress:**\n\n${statusText}`;

            if (response.length > 1800) {
                await interaction.editReply(response.substring(0, 1800) + '...\n\n(Truncated because I have too much going on.)');
            } else {
                await interaction.editReply(response);
            }
        } catch (error) {
            console.error('[Status Command Error]', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
