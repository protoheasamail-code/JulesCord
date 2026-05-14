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
                agentsContent = 'Failed to read AGENTS.md.';
                console.error('Error reading AGENTS.md:', err);
            }

            // Truncate to 1800 characters to fit within Discord embed limits
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Jules Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorMsg);
            try {
                if (interaction.deferred) {
                     await interaction.editReply({ content: 'An error occurred while executing the command.' }).catch(() => {});
                } else {
                     await interaction.reply({ content: 'An error occurred while executing the command.', ephemeral: true }).catch(() => {});
                }
            } catch(e) {}
        }
    },
};