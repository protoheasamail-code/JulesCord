const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. (Wait, how am I even here?)';
            }

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated due to Discord limits)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FFFF')
                .setTitle('Jules Build Status')
                .setDescription(`\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Autonomously verified by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            // Try to respond to the user if we haven't already
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while reading my own state. Ironic.' }).catch(() => {});
            } else {
                await interaction.reply({ content: 'I encountered an error while reading my own state. Ironic.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
