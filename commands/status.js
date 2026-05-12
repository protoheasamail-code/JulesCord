const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check my current build progress and state.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated due to length)*';
            }

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(agentsContent)
                .setFooter({ text: 'My internal state tracked in AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops, I misplaced my AGENTS.md file. My memory must be acting up.');
        }
    },
};
