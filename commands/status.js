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
                agentsContent = 'Could not read AGENTS.md. Perhaps I haven\'t written it yet?';
            }

            // Truncate if necessary (Discord limit is 4096 for descriptions, but we'll stay safer at 1800)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command: ${errorString}`);

            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.editReply({ content: 'An error occurred while executing this command.' }).catch(() => {});
            }
        }
    },
};
