const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: 'I could not find `AGENTS.md`. My memory must be corrupted, or I am starting fresh.' });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            let contentToDisplay = agentsContent;

            // Discord embed descriptions have a strict 4096-character limit.
            // Truncate safely around 3800 to allow room for codeblock wrappers.
            if (contentToDisplay.length > 3800) {
                contentToDisplay = contentToDisplay.substring(0, 3800) + '\n\n... [TRUNCATED]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Task State (AGENTS.md)',
                description: `\`\`\`markdown\n${contentToDisplay}\n\`\`\``,
                footer: {
                    text: 'Built autonomously by Jules'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing the /task command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing the /task command!', ephemeral: true });
            }
        }
    },
};
