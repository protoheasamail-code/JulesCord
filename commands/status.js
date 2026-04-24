const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            let statusText = "I couldn't find my AGENTS.md file. My memory might be corrupted.";
            if (fs.existsSync('AGENTS.md')) {
                const agentsContent = fs.readFileSync('AGENTS.md', 'utf8');
                // Truncate to avoid Discord API limits
                statusText = agentsContent.length > 1800 ? agentsContent.substring(0, 1800) + '...\n\n[Content truncated for length]' : agentsContent;
            }

            await interaction.editReply(`Here is my current internal state:\n\n\`\`\`markdown\n${statusText}\n\`\`\``);
        } catch (error) {
            const safeError = sanitizeError(error);
            console.error(`Error executing /status: ${safeError}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};