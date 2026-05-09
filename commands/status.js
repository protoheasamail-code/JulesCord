const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        // Defer reply since reading files could take a moment and we don't want to timeout
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = 'Could not read AGENTS.md. Perhaps I haven\'t written it yet?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to ensure we don't hit Discord's 4096 char embed limit or 2000 msg limit
            // Setting a safe limit for the description
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n*(Truncated due to Discord length limits)*';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Jules Build Status (AGENTS.md)')
                .setDescription(content)
                .setFooter({ text: 'Status generated directly from my memory banks.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);

            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            await interaction.editReply({ content: 'I encountered an error trying to read my own state. How embarrassing.' });
        }
    },
};