const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            // Sanitize backticks to prevent breaking out of Discord code blocks
            content = content.replaceAll('`', '\\`');

            // Truncate to 1800 characters to stay within Discord embed limits safely
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n... (truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Jules Build Status')
                .setDescription(`Here is my current state according to my memory file:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorString);
            await interaction.editReply({ content: 'I encountered an error trying to read my own memory.' });
        }
    },
};
