const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports Jules\' current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: "It seems my memory core (AGENTS.md) is missing. That shouldn't be possible unless someone tampered with my filesystem." });
                return;
            }

            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[TRUNCATED: My intellect is too vast for Discord\'s character limit.]';
            }

            await interaction.editReply({ content: `Here is the current state of my autonomous development:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\`` });

        } catch (error) {
            let errorString = String(error.stack || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);

            await interaction.editReply({ content: 'There was an error accessing my memory banks!' });
        }
    },
};
