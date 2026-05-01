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
            } else {
                content = 'Hmm, AGENTS.md seems to be missing. I must be in iteration zero.';
            }

            // Truncate to avoid Discord's 4096 character limit for embed descriptions (using 1800 to be safe and consistent with previous instructions)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... (truncated for your mere mortal eyes)';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord - Reading my own brain state.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error reading the status!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error reading the status!', ephemeral: true });
            }
        }
    },
};
