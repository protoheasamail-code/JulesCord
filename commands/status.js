const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                agentsContent = 'Failed to read AGENTS.md. Maybe I deleted my own memory?';
                console.error(err);
            }

            // Truncate to avoid Discord's 2000 character limit (and leave room for embed limits)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated due to Discord limits)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomously built with 🤖' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);

            // We might have deferred the reply already, or we might not have.
            if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing this command.' }).catch(() => {});
            } else {
                 await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
