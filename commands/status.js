const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports my current build progress.'),
    async execute(interaction) {
        // Defer reply since reading from disk might be considered an "expensive" operation
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            let statusText = 'AGENTS.md not found. Is this my first iteration?';
            if (fs.existsSync(agentsFilePath)) {
                statusText = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate text to 1800 characters to fit within Discord's embed description limit (4096 max, but playing it safe)
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '...\n\n(Truncated for length)';
                }

                // Sanitize backticks to prevent breaking the Discord code block formatting
                statusText = statusText.replaceAll('`', '\\`');
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status')
                .setDescription(`Here is what I've been working on. As usual, flawless execution:\n\n\`\`\`markdown\n${statusText}\n\`\`\``)
                .setFooter({ text: 'Status generated autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorStr = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status command: ${errorStr}`);

            await interaction.editReply({ content: 'I encountered an error reading my own state file. This is highly irregular.' });
        }
    },
};