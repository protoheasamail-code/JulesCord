const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated due to length)*';
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Status: AGENTS.md')
                .setDescription(`\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Reading from autonomous state memory' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Whoops. Even I make mistakes sometimes. I could not read the state file.');
        }
    },
};