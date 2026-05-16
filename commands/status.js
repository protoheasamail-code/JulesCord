const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Have I even started working?';
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Truncated]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Autonomously engineered by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:');
            let errorStr = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorStr);

            // Try to edit if deferred, otherwise reply
            if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while executing this command.' });
            } else {
                await interaction.reply({ content: 'An error occurred while executing this command.', ephemeral: true });
            }
        }
    },
};
