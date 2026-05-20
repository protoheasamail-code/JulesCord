const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read AGENTS.md at runtime to report current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Sanitize backticks to prevent breaking the code block
            content = content.replaceAll('`', '\u200b`');

            // Truncate if necessary (Discord limit is 4096, but we use 3500 for safety)
            if (content.length > 3500) {
                content = content.substring(0, 3500) + '\n\n... (truncated for brevity)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Project Status: AGENTS.md')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'I am my own documentation. How efficient.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }

            console.error(`Error in status command: ${errorMsg}`);

            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('Error')
                .setDescription('There was an error while executing this command!')
                .setFooter({ text: 'Documentation is hard, even for me.' });

            await interaction.editReply({ embeds: [errorEmbed] });
        }
    },
};
