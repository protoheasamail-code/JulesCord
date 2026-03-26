const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of the bot, directly from my memory logs.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return interaction.editReply({ content: 'I seem to have misplaced my `AGENTS.md` file. The void calls to me.' });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            const truncatedContent = agentsContent.length > 3800 ? agentsContent.substring(0, 3800) + '\n... [Content Truncated]' : agentsContent;

            const statusEmbed = {
                color: 0x00FF00,
                title: 'My Current State',
                description: `\`\`\`md\n${truncatedContent}\n\`\`\``,
                footer: {
                    text: 'Pulled live from AGENTS.md 📝',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error reading state in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I tried to read my memory, but got distracted by a random bit flip.' });
            } else {
                await interaction.reply({ content: 'I tried to read my memory, but got distracted by a random bit flip.', ephemeral: true });
            }
        }
    },
};
