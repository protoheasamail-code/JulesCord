const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('Cannot find my memory core (AGENTS.md). That is highly unusual.');
            }

            let statusText = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to avoid Discord's 2000 character limit for messages
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n\n...[Truncated for your human readability limits]...';
            }

            await interaction.editReply({
                content: `Here is a report on my self-assembly process:\n\n\`\`\`markdown\n${statusText}\n\`\`\``
            });

        } catch (error) {
            let errorMsg = error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in status command:', errorMsg);
            await interaction.editReply('A brief malfunction occurred while reading my state. Don\'t worry, I\'m still superior.');
        }
    },
};