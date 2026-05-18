const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md not found.';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to 1800 characters to prevent DiscordAPIError
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n... [TRUNCATED]';
            }

            // Escape backticks to prevent breaking the code block
            agentsContent = agentsContent.replaceAll('`', '\\`');

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current state based on \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Status Report' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command: ${errorMsg}`);

            await interaction.editReply({ content: 'I encountered an error trying to read my status.' });
        }
    },
};
