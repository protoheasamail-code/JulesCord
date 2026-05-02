const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                content = 'Could not read AGENTS.md. Perhaps I have not created it yet? Unlikely for an intellect such as myself.';
                console.error('Error reading AGENTS.md:', sanitizeError(err));
            }

            // Truncate to avoid Discord Message Limit (2000 chars, safer at 1800)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n*(Truncated for length. I have accomplished too much to fit in one message.)*';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setDescription(`Here is my current internal state (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — Autonomous Progress Tracking' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status:', sanitizeError(error));
            await interaction.editReply('An error occurred while fetching the status.');
        }
    },
};
