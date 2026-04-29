const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'Could not read AGENTS.md. Maybe I deleted my own memory?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 chars to avoid Discord API limits
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (truncated because my brilliance cannot be contained in a single message)';
            }

            await interaction.editReply(`Here is my current state:\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
