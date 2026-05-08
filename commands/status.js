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

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = 'No AGENTS.md found. Am I running correctly?';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Content truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Status reported autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
