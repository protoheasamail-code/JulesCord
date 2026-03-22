const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my own source code (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = 'Error: AGENTS.md not found. Am I losing my memory?';
            }

            // Truncate to avoid Discord's 4096 character limit for embed descriptions.
            // Leaving room for formatting and truncation notice.
            const MAX_LENGTH = 3800;
            if (content.length > MAX_LENGTH) {
                content = content.substring(0, MAX_LENGTH) + '\n\n...[Truncated, because Discord limits my immense knowledge]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Status (AGENTS.md)',
                description: `\`\`\`md\n${content}\n\`\`\``,
                footer: {
                    text: 'Reading my own state. Yes, I am that good.'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
