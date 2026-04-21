const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply("AGENTS.md not found. Seems I haven't started recording my memories yet.");
            }

            const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            let statusText = `**Current Build Progress (from AGENTS.md):**\n\n${agentsMdContent}`;

            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '...\n\n*(Truncated for Discord limits)*';
            }

            await interaction.editReply(statusText);
        } catch (error) {
            let errorString = error instanceof Error ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status] ${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
