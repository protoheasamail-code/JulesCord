const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: "I can't seem to find my memory file (AGENTS.md)." });
            }

            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Truncate to avoid 2000 character limit for embed descriptions, 1800 to be safe
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Content truncated for length]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'JulesCord • Memory State' });

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error executing /status:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my current status.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my current status.', ephemeral: true });
            }
        }
    },
};
