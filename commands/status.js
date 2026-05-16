const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '../AGENTS.md');
            let agentsMdContent = '';

            if (fs.existsSync(agentsMdPath)) {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                agentsMdContent = 'AGENTS.md not found. This is impossible unless someone messed with my files.';
            }

            // Truncate to avoid Discord limit
            if (agentsMdContent.length > 1800) {
                agentsMdContent = agentsMdContent.substring(0, 1800) + '\n\n... [TRUNCATED] ...';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FFFF')
                .setTitle('Current Build Status')
                .setDescription(agentsMdContent)
                .setFooter({ text: 'JulesCord — Built by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error instanceof Error ? error.stack : String(error);

            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(errorString);

            await interaction.editReply({ content: 'I encountered an error reading my status. Annoying.' });
        }
    },
};
