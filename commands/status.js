const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [Truncated due to length]';
                }
            } else {
                content = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Reading from my own memory banks.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(sanitizeError(error));
            const replyMethod = interaction.deferred || interaction.replied ? 'followUp' : 'reply';
            await interaction[replyMethod]({ content: 'An error occurred while reading my status.', ephemeral: true });
        }
    },
};
