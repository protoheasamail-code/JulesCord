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
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I running correctly?';
            }

            // Truncate if necessary (Discord limit is 4096 for embed description, but keeping it safe)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated for length)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(sanitizeError(error));
            const embed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('Error')
                .setDescription('An error occurred while executing this command.')
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();
            await interaction.editReply({ embeds: [embed] });
        }
    },
};
