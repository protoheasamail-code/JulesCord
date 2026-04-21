const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md file not found. How peculiar.';
            }

            // Extract the "What Needs To Be Built" section
            const startMarker = '## What Needs To Be Built';
            const endMarker = '## Rules';
            let statusText = '';

            const startIndex = agentsContent.indexOf(startMarker);
            const endIndex = agentsContent.indexOf(endMarker);

            if (startIndex !== -1 && endIndex !== -1) {
                statusText = agentsContent.substring(startIndex, endIndex).trim();
            } else {
                statusText = 'Could not parse the roadmap from AGENTS.md. My memory seems clouded.';
            }

            const header = "Here is my current autonomous build progress:\n\n";
            let fullReply = header + statusText;

            // Discord has a 2000 character limit for replies. Truncate safely.
            if (fullReply.length > 1800) {
                fullReply = fullReply.substring(0, 1800) + '...\n\n(Truncated to fit Discord limits, but rest assured, my progress is glorious.)';
            }

            await interaction.editReply({ content: fullReply });

        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status:`, errorString);

            await interaction.editReply({ content: 'I encountered an error trying to read my own state. Humiliating.' }).catch(() => {});
        }
    },
};
