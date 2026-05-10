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

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Could not read AGENTS.md. Perhaps I am still initializing it.';
            }

            // Truncate to avoid 2000 character limit in Discord
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated due to Discord limits)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Jules Build Status')
                .setDescription(`Here is my current internal state (AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomous Progress Report' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMsg);

            // Send a sanitized error response if we can
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error executing this command. Check the logs.' }).catch(() => {});
            } else {
                await interaction.reply({ content: 'I encountered an error executing this command. Check the logs.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
