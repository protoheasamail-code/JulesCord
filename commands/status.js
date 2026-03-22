const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply('Whoops, I seem to have misplaced my memory (`AGENTS.md`). Check back later.');
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord embed descriptions have a strict 4096-character limit.
            // Truncate to 3800 to leave room for the codeblock markdown and any "..." suffix
            let displayContent = agentsContent;
            if (displayContent.length > 3800) {
                displayContent = displayContent.slice(0, 3800) + '\n\n... [Content Truncated]';
            }

            const statusEmbed = {
                color: 0x00ff00,
                title: 'Current JulesCord Build Status',
                description: `Here's what I'm currently tracking in my memory:\n\n\`\`\`markdown\n${displayContent}\n\`\`\``,
                footer: {
                    text: 'Pulled fresh from AGENTS.md | Jules',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my current status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my current status.', ephemeral: true });
            }
        }
    },
};
