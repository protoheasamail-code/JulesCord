const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord embed descriptions have a limit of 4096 characters.
            // Truncating to 1800 characters to be safe and avoid hitting message limits.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n*(Truncated due to Discord length limits)*';
            }

            const statusEmbed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Jules continuous build loop' })
                .setTimestamp();

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('Error reading my state file. Even AI has bugs sometimes.');
        }
    },
};