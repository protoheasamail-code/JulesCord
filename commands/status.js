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
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Have I not created it yet? Unlikely, I am practically perfect.';
            }

            // Truncate to 1800 characters to ensure we stay under the Discord 2000 char limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length. Read the repo, human.]';
            }

            await interaction.editReply({
                content: `Here is my current build status, fetched directly from my own memory:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            console.error(`Error executing /status command:\n${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
