const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFile = fs.readFileSync('AGENTS.md', 'utf8');
            const sanitizedContent = agentsFile.replaceAll('`', '\u200b`');
            const truncatedContent = sanitizedContent.length > 3500 ? sanitizedContent.substring(0, 3500) + '...' : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Tracking progress autonomously' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error executing /status:', errorMsg);
            await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};
