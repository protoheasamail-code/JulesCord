const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const content = fs.readFileSync('AGENTS.md', 'utf8');
            const truncatedContent = content.substring(0, 1800) + (content.length > 1800 ? '\n\n... (truncated)' : '');

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Progress')
                .setDescription(`\`\`\`md\n${truncatedContent}\n\`\`\``)
                .setFooter({ text: 'Read dynamically from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply('There was an error trying to read the status.');
        }
    },
};
