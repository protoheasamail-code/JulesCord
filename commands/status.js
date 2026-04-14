const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = "AGENTS.md not found! Looks like someone deleted my brain.";
            }

            // Truncate to 1800 characters to prevent DiscordAPIError for long messages
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... [Truncated due to Discord limits]';
            }

            await interaction.editReply({
                content: `Here is my current internal state (AGENTS.md):\n\`\`\`markdown\n${agentsContent}\n\`\`\``
            });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error reading AGENTS.md:', errorLog);
            await interaction.editReply({
                content: 'Failed to read my internal state. I might be having an existential crisis.'
            });
        }
    },
};
