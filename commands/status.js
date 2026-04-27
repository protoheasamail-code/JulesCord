const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord API limits (max 2000 chars, leaving room for formatting)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n(Truncated due to Discord message length limits)';
                }

                await interaction.editReply({
                    content: `Here is my current internal status:\n\`\`\`md\n${content}\n\`\`\``
                });
            } else {
                await interaction.editReply({
                    content: "Could not find AGENTS.md! How am I supposed to know what I'm doing?"
                });
            }
        } catch (error) {
            console.error(sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'There was an error executing this command!' });
            }
        }
    },
};
