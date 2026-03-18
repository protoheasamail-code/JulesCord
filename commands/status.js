const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my internal state (AGENTS.md).'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to ensure it fits nicely in a Discord embed (max 4096, using 3800 to be safe with formatting)
                if (agentsContent.length > 3800) {
                    agentsContent = agentsContent.substring(0, 3800) + '\n\n... [Content Truncated] ...';
                }
            } else {
                agentsContent = 'AGENTS.md not found. This is highly unusual for my flawless systems.';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Status (AGENTS.md)',
                description: "```markdown\n" + agentsContent + "\n```",
                footer: {
                    text: 'JulesCord • State File Reader',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
