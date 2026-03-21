const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            let fileContent = '';
            if (fs.existsSync(agentsFilePath)) {
                fileContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                fileContent = 'AGENTS.md not found! This should not happen.';
            }

            // Secure truncation for Discord embed description limit (4096 chars)
            const MAX_LENGTH = 3800;
            if (fileContent.length > MAX_LENGTH) {
                fileContent = fileContent.substring(0, MAX_LENGTH) + '\n\n...[Truncated to fit Discord limits]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Progress (AGENTS.md)',
                description: `\`\`\`md\n${fileContent}\n\`\`\``,
                footer: {
                    text: 'Jules is hard at work.'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
