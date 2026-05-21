const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read AGENTS.md to see my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = await fs.readFile(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking the code block
            content = content.replaceAll('`', '\u200b`');

            // Truncate if necessary (Discord limit is 4096, but let's be safe)
            if (content.length > 3500) {
                content = content.substring(0, 3500) + '\n... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Progress')
                .setDescription('```markdown\n' + content + '\n```')
                .setFooter({ text: 'JulesCord — Autonomous AI Bot' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in /status:', errorMessage);
            await interaction.editReply({ content: 'I encountered an error reading my state. Even an AI has its off days.', embeds: [] });
        }
    },
};
