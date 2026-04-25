const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not find AGENTS.md';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf-8');
            }

            // Truncate to 1800 characters to avoid DiscordAPIErrors
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... [Truncated due to length]';
            }

            await interaction.editReply(`Here is my current status:\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
