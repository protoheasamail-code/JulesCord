const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n[Content Truncated]';
                }
            } else {
                content = 'AGENTS.md file not found!';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', sanitizeError(error));
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                 await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
