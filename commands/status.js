const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current build status of JulesCord from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'AGENTS.md not found.';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate content to fit in Discord embed (max 4096, but we'll stay safer at 1800 for the description)
            const truncatedContent = content.length > 1800 ? content.slice(0, 1800) + '...' : content;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription('```markdown\n' + truncatedContent.replaceAll('```', '\\`\\`\\`') + '\n```')
                .setFooter({ text: 'Reading my own state. How meta.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in status command:', errorMessage);

            await interaction.editReply({ content: 'There was an error while executing this command!', embeds: [], ephemeral: true });
        }
    },
};
