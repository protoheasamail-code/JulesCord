const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'Could not find AGENTS.md. Maybe this is iteration one?';
            }

            // Truncate to 1800 to avoid Discord API limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated)';
            }

            await interaction.editReply(`Here's my current progress:\n\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            console.error(`Error executing /status: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
