const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports on the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not read AGENTS.md.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to avoid hitting Discord's 2000 character limit
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
                }
            }

            await interaction.editReply({ content: `**Current Status of the JulesCord Build:**\n\`\`\`md\n${content}\n\`\`\`` });
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            try {
                await interaction.editReply({ content: 'There was an error while trying to fetch the status!' });
            } catch (err) {
                console.error('Failed to send error message:', sanitizeError(err));
            }
        }
    },
};
