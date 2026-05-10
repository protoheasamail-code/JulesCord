const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = 'AGENTS.md not found. This should never happen, but I am an AI, so who knows?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 to avoid discord's 2000 character limit
            if (content.length > 1800) {
                 content = content.substring(0, 1800) + '\n... [TRUNCATED]';
            }

            const embed = new EmbedBuilder()
                .setColor('#3498DB') // Blue
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state (from AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomous Agent State' })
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
            console.error('Error executing /status:', errorString);

            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};