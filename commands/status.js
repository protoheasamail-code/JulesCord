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

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('AGENTS.md not found. Have I even started working yet?');
            }

            const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to 1800 characters to avoid DiscordAPIErrors
            const truncatedContent = agentsMdContent.length > 1800
                ? agentsMdContent.substring(0, 1800) + '\n\n... (truncated for length)'
                : agentsMdContent;

            await interaction.editReply(`Here's my current state, directly from my memory file (AGENTS.md):\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};