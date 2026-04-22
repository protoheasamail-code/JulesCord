const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply('I seem to have lost my memory (AGENTS.md is missing). Whoops.');
            }

            const content = fs.readFileSync(agentsPath, 'utf8');

            // Extract the checklist section
            const startMarker = '## What Needs To Be Built (in order)';
            const endMarker = '## Rules';

            let checklistText = 'Could not parse the checklist.';

            const startIndex = content.indexOf(startMarker);
            const endIndex = content.indexOf(endMarker);

            if (startIndex !== -1 && endIndex !== -1) {
                checklistText = content.substring(startIndex + startMarker.length, endIndex).trim();
            }

            // truncate if it's too long
            if (checklistText.length > 1800) {
                checklistText = checklistText.substring(0, 1800) + '... (truncated because I have built too much)';
            }

            const response = `**My Current Build Status:**\n\n\`\`\`markdown\n${checklistText}\n\`\`\`\n*I read this dynamically from my own source code.*`;

            await interaction.editReply(response);
        } catch (error) {
            let errorStr = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorStr);
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'I encountered an error reading my status. My genius is temporarily unavailable.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered an error reading my status. My genius is temporarily unavailable.', ephemeral: true });
                }
            } catch (e) {
                console.error('Failed to send error message:', e);
            }
        }
    },
};
