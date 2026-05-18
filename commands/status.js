const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows what I am currently working on (my internal state).'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'I seem to have misplaced my brain. AGENTS.md not found.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [Truncated because Discord limits my genius]';
                }
            }

            // Escape backticks to avoid breaking out of Discord code blocks
            content = content.replaceAll('`', '\\`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('My Current State (AGENTS.md)')
                .setDescription(`Here is what I've been doing while you were busy breathing:\n\n\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Status pulled directly from my autonomous brain' })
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
            console.error(errorMsg);

            await interaction.editReply({ content: 'I tried to read my mind, but ran into an error.' });
        }
    },
};
