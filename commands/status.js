const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            let agentsMdContent = '';
            try {
                agentsMdContent = fs.readFileSync('AGENTS.md', 'utf-8');
            } catch (err) {
                agentsMdContent = 'Could not read AGENTS.md. Perhaps I deleted my own memory?';
                console.error('Error reading AGENTS.md:', err);
            }

            // Truncate to avoid Discord API Error (Message length limit is 2000 chars)
            if (agentsMdContent.length > 1800) {
                agentsMdContent = agentsMdContent.substring(0, 1800) + '... (truncated)';
            }

            await interaction.editReply(`Here's a peek at my internal memory and build status:\n\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``);
        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
